// @ts-check
import { readFileSync, writeFileSync } from 'node:fs';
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
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        writeFileSync(`${out}/_headers`, headersFile({ preview: PREVIEW }));
        writeFileSync(`${out}/_redirects`, redirectsFile({ hvac: HVAC_BUILT }));
        logger.info(`wrote _headers (${PREVIEW ? 'preview, X-Robots-Tag noindex' : 'production'}) and _redirects`);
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
    build: {
      // Astro inlines every component <script> under 4 KB. These two do nothing until later (the WebGL
      // loader waits for interaction/idle, the area hint for focus), so they ship as cacheable files and
      // stay out of the 30 KB HTML budget. Anything else keeps the default (undefined = 4 KB rule).
      assetsInlineLimit: (file) => (/(ThermalPlate|ServiceArea)\.astro_astro_type_script/.test(file) ? false : undefined),
    },
  },
  integrations: [
    siteIntegration(),
    sitemap({
      filter: (page) => !/^\/(404|admin|api|og|thanks)\//.test(new URL(page).pathname),
      namespaces: { news: false, video: false, image: false, xhtml: false },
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
      scriptDirective: { resources: ["'self'"], hashes: [SPECULATION_RULES_HASH] },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "manifest-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "worker-src 'self' blob:",
      ],
    },
  },
});
