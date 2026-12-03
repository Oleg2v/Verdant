// @ts-check
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SPECULATION_RULES_HASH } from './src/lib/speculation.mjs';
import { assertProductionReady } from './src/lib/facts-guard.mjs';
import { redirectsFile } from './src/lib/redirects.mjs';
import { headersFile } from './src/lib/headers.mjs';

/**
 * Build modes (docs/BUILD-NOTES.md):
 *   PUBLIC_PREVIEW=1 astro build  -> preview: https://sd-repair.kikkey.com, noindex everywhere,
 *                                    missing client facts render as visible [PLACEHOLDER] chips.
 *   astro build                   -> production: https://appliancehvacexperts.com; refuses to start
 *                                    while required client facts are null (src/lib/facts-guard.mjs).
 */
const business = JSON.parse(readFileSync(new URL('./src/content/site/business.json', import.meta.url), 'utf8'));
const PREVIEW = ['1', 'true'].includes(String(process.env.PUBLIC_PREVIEW ?? '').toLowerCase());
const SITE = PREVIEW ? business.domain.preview : business.domain.production;
const HVAC_BUILT = Boolean(business.features?.hvac) && (PREVIEW || Boolean(business.licenses?.cslb));
/** Sitemap <lastmod> per URL from the content's updatedAt (doc 07 §9.3). */
const readJson = (f) => JSON.parse(readFileSync(new URL(`./src/content/site/${f}.json`, import.meta.url), 'utf8'));
const home = readJson('home');
const LASTMOD = new Map([['/', home.updatedAt]]);
for (const s of readJson('services')) if (s.updatedAt) LASTMOD.set(`/${s.id}/`, s.updatedAt);
for (const b of readJson('brands')) if (b.updatedAt) LASTMOD.set(`/brands/${b.id}/`, b.updatedAt);
for (const a of readJson('areas')) if (a.updatedAt) LASTMOD.set(a.id === 'san-diego' ? '/' : `/service-areas/${a.id}/`, a.updatedAt);
LASTMOD.set('/', home.updatedAt);
// /book/ has no content file: its last commit date (the page + the form), else the home page's date.
try {
  const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'src/pages/book', 'src/components/forms'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  LASTMOD.set('/book/', /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : home.updatedAt);
} catch {
  LASTMOD.set('/book/', home.updatedAt);
}
// Page JSON (docs/PAGE-CONTENT-CONTRACT.md): its updatedAt counts for its route (the later date wins over the
// entity's). Read leniently: writers' files may be half-written; the build itself validates them.
const HUB_ROUTES = { services: '/services/', brands: '/brands/', 'service-areas': '/service-areas/', guides: '/guides/' };
const pageRoute = (family, id) =>
  family === 'brand' ? `/brands/${id}/`
  : family === 'area' ? `/service-areas/${id}/`
  : family === 'guide' ? `/guides/${id}/`
  : family === 'hub' ? HUB_ROUTES[id]
  : `/${id}/`;
const PAGES_DIR = new URL('./src/content/pages/', import.meta.url);
for (const dir of existsSync(PAGES_DIR) ? readdirSync(PAGES_DIR, { withFileTypes: true }) : []) {
  if (!dir.isDirectory()) continue;
  for (const f of readdirSync(new URL(`${dir.name}/`, PAGES_DIR))) {
    if (!f.endsWith('.json')) continue;
    try {
      const p = JSON.parse(readFileSync(new URL(`${dir.name}/${f}`, PAGES_DIR), 'utf8'));
      const r = typeof p.id === 'string' ? pageRoute(p.family, p.id) : undefined;
      if (!r || !/^\d{4}-\d{2}-\d{2}$/.test(String(p.updatedAt))) continue;
      if (!LASTMOD.has(r) || p.updatedAt > LASTMOD.get(r)) LASTMOD.set(r, p.updatedAt);
    } catch {
      // half-written JSON: no lastmod for that route
    }
  }
}
/** Production routes whose HTML carries robots noindex (area index gate, /thanks/, empty /guides/): kept out of the sitemap. */
const NOINDEX = new Set();

/** One id per build: appended as ?v= to fetched JSON fragments, which are served immutable (src/lib/headers.mjs). */
const BUILD_ID = process.env.BUILD_ID || Date.now().toString(36);

/** Facts guard, _headers and _redirects. Pure static output: no adapter. */
function siteIntegration() {
  /** @type {import('astro').AstroIntegration} */
  const integration = {
    name: 'site:build-mode',
    hooks: {
      'astro:config:setup': ({ command, logger }) => {
        if (command !== 'build') return;
        logger.info(`mode: ${PREVIEW ? 'PREVIEW (noindex, placeholders visible)' : 'PRODUCTION'} -> ${SITE}`);
        if (!PREVIEW) assertProductionReady(business);
      },
      'astro:build:done': ({ dir, pages, logger }) => {
        const out = fileURLToPath(dir);
        // Directory routes only (a page written as <route>index.html): 404 is /404.html, not /404/.
        const routes = pages.map((p) => `/${p.pathname}`).filter((r) => r.endsWith('/') && existsSync(`${out}${r}index.html`));
        // Astro's hash-based CSP arrives as a <meta>. Strip it from each built route and send one site-wide
        // header policy instead (src/lib/headers.mjs mergeCsp: the union of the pages' script hashes, one
        // _headers rule): ~0.6 KB of incompressible hashes leave the HTML, and a header is the stronger form.
        const csp = [];
        for (const r of routes) {
          const f = `${out}${r}index.html`;
          if (!existsSync(f)) continue;
          const html = readFileSync(f, 'utf8');
          // Preview is noindex everywhere (and served with X-Robots-Tag); production noindex is deliberate.
          if (!PREVIEW && /<meta name="robots" content="[^"]*noindex/i.test(html)) NOINDEX.add(r);
          const m = html.match(/<meta http-equiv="content-security-policy" content="([^"]*)">/i);
          if (!m) continue;
          writeFileSync(f, html.replace(m[0], ''));
          csp.push([r, m[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')]);
        }
        // 404.html keeps its own meta (served on any path), but the site-wide header applies to it as well, so
        // its hashes join the union.
        const nf = existsSync(`${out}/404.html`) ? readFileSync(`${out}/404.html`, 'utf8').match(/<meta http-equiv="content-security-policy" content="([^"]*)">/i) : null;
        if (nf) csp.push(['/404.html', nf[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')]);
        writeFileSync(`${out}/_headers`, headersFile({ preview: PREVIEW, csp }));
        writeFileSync(`${out}/_redirects`, redirectsFile({ hvac: HVAC_BUILT, routes, noindex: [...NOINDEX] }));
        logger.info(`wrote _headers (${PREVIEW ? 'preview, X-Robots-Tag noindex' : 'production'}) and _redirects`);
        if (NOINDEX.size) logger.info(`noindex, kept out of the sitemap: ${[...NOINDEX].join(' ')}`);
      },
    },
  };
  return integration;
}

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prerenderConflictBehavior: 'error',
  scopedStyleStrategy: 'class',
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: false },
  image: { responsiveStyles: false },
  vite: {
    define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
    build: {
      // No chunk has dependencies worth preloading: skip Vite's __vitePreload wrapper on dynamic imports.
      modulePreload: false,
      // Astro inlines every component <script> under 4 KB. These two do nothing until later (the WebGL
      // loader waits for interaction/idle, the area hint for focus), so they ship as cacheable files and
      // stay out of the 30 KB HTML budget. Anything else keeps the default (undefined = 4 KB rule).
      assetsInlineLimit: (file) => (/(ThermalPlate|ServiceArea)\.astro_astro_type_script/.test(file) ? false : undefined),
    },
  },
  integrations: [
    siteIntegration(),
    sitemap({
      // Runs after site:build-mode's build:done (integration order), so NOINDEX is filled by then.
      filter: (page) => {
        const p = new URL(page).pathname;
        return !/^\/(404|admin|api|og|thanks)\//.test(p) && !NOINDEX.has(p);
      },
      namespaces: { news: false, video: false, image: false, xhtml: false },
      serialize: (item) => {
        const d = LASTMOD.get(new URL(item.url).pathname);
        return d ? { ...item, lastmod: new Date(`${d}T00:00:00Z`).toISOString() } : item;
      },
    }),
  ],
  fonts: [
    {
      // Mona Sans (OFL), subset + renamed per the Reserved Font Name clause. See src/assets/fonts/README.md.
      provider: fontProviders.local(),
      name: 'Field Sans',
      cssVariable: '--font-sans',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/field-sans-var.woff2'],
            weight: '300 800',
            stretch: '87.5% 112.5%',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      // Geist Mono (OFL): the spec-label voice. Never preloaded; optional = never swaps late.
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      display: 'optional',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/geist-mono-var.woff2'],
            weight: '400 600',
            style: 'normal',
            display: 'optional',
          },
        ],
      },
    },
  ],
  security: {
    csp: {
      algorithm: 'SHA-256',
      // Inline style attributes (diagram part offsets: style="--dx:..") need 'unsafe-inline'.
      // With it present Astro emits no style hashes (they would disable it). Scripts stay hash-only.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
      // Cloudflare Web Analytics: on a Cloudflare-proxied zone with automatic setup, the edge injects its
      // beacon into every HTML response. Allow it, or the CSP block becomes a console error (Best Practices < 100).
      scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'], hashes: [SPECULATION_RULES_HASH] },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloudflareinsights.com",
        "manifest-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "worker-src 'self' blob:",
      ],
    },
  },
});
