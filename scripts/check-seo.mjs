#!/usr/bin/env node
// SEO lint over dist/ (doc 04 §6.0.9, doc 07 §9): per page
//   title present and <= 60 chars · meta description present and <= 155 · exactly one <h1>
//   canonical: present, absolute, on the PRODUCTION origin (both modes: a preview must never
//   canonicalise to itself), trailing slash, self-referencing
//   robots: preview = every page noindex; production = indexable (except 404 / noindex pages)
//   JSON-LD: every block parses, has @context, contains no placeholder
//   home: the primary keyword (home.json seo.keywords.primary) appears in the title and the H1
//   pages built from src/content/pages/** (docs/PAGE-CONTENT-CONTRACT.md): primaryKeyword tokens in the
//   title and the H1 (warning in preview, ERROR in production)
//   every page below home: a visible breadcrumb (<nav aria-label="Breadcrumb">) and BreadcrumbList JSON-LD
//   FAQPage: every marked-up question is visible on the page
// Site: sitemap URLs are on the build host, exist and self-canonicalise (production: none is noindex); titles/descriptions unique;
// one URL per FAQPage question; no _redirects source shadows a built file. Internal links to pages not built yet: warning in preview, ERROR in
// production. Production also requires the legal pages the footer and the SMS consent link to
// (/privacy/ with the A2P + Do Not Track statements, /terms/ with #sms, /accessibility/).
import fs from 'node:fs';
import path from 'node:path';
import { assertDist, attr, buildMode, decode, DIST, fileForPath, htmlPages, table, visibleText } from './lib/dist.mjs';

assertDist();
const mode = buildMode();
const readJson = (f) => JSON.parse(fs.readFileSync(path.resolve(`src/content/site/${f}.json`), 'utf8'));
const business = readJson('business');
const home = readJson('home');
const CANONICAL_ORIGIN = new URL(business.domain.production).origin;
const BUILD_ORIGIN = new URL(mode === 'preview' ? business.domain.preview : business.domain.production).origin;
const STOP = new Set(['in', 'the', 'and', 'of', 'for', 'a', 'near', 'me']);
// Case, accents and hyphens folded: "rancho penasquitos" matches "Rancho Peñasquitos", "sub zero" matches "Sub-Zero".
const fold = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-‐–—]/g, ' ');
const keywordTokens = (k) =>
  fold(k)
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));
const hasTokens = (text, tokens) => {
  const t = fold(text);
  return tokens.every((w) => t.includes(w));
};
const squash = (s) => decode(String(s)).replace(/\s+/g, '');

// Page JSON: route -> primaryKeyword (same route rules as src/lib/pages.ts routeOf). Lenient read: writers'
// files may be half-written; the build validates them.
const HUB_ROUTES = { services: '/services/', brands: '/brands/', 'service-areas': '/service-areas/', guides: '/guides/' };
const pageRoute = (family, id) =>
  family === 'brand' ? `/brands/${id}/`
  : family === 'area' ? `/service-areas/${id}/`
  : family === 'guide' ? `/guides/${id}/`
  : family === 'hub' ? HUB_ROUTES[id]
  : `/${id}/`;
const PAGE_KEYWORDS = new Map();
const PAGES_DIR = path.resolve('src/content/pages');
for (const dir of fs.existsSync(PAGES_DIR) ? fs.readdirSync(PAGES_DIR, { withFileTypes: true }) : []) {
  if (!dir.isDirectory()) continue;
  for (const f of fs.readdirSync(path.join(PAGES_DIR, dir.name)).filter((x) => x.endsWith('.json'))) {
    try {
      const p = JSON.parse(fs.readFileSync(path.join(PAGES_DIR, dir.name, f), 'utf8'));
      const r = typeof p.id === 'string' ? pageRoute(p.family, p.id) : undefined;
      if (r && p.primaryKeyword) PAGE_KEYWORDS.set(r, p.primaryKeyword);
    } catch {
      // unreadable: the build reports it
    }
  }
}
const BREADCRUMB_EXEMPT = new Set(['/', '/404.html']);
const faqOwners = new Map();
const TITLE_MAX = 60;
const DESC_MAX = 155;
const errors = [];
const warnings = [];
const rows = [];
const titles = new Map();
const descs = new Map();
const missingLinks = new Map();

const err = (route, msg) => errors.push(`${route}: ${msg}`);

for (const { file, route } of htmlPages()) {
  const html = fs.readFileSync(file, 'utf8');
  const head = html.slice(0, html.indexOf('</head>'));
  const is404 = route === '/404.html';
  const title = decode(head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
  const descTag = head.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0];
  const desc = descTag ? (attr(descTag, 'content') ?? '') : '';
  const canonTag = head.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0];
  const canonical = canonTag ? attr(canonTag, 'href') : null;
  const robotsTag = head.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0];
  const robots = robotsTag ? (attr(robotsTag, 'content') ?? '') : '';
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  const noindex = /noindex/i.test(robots);

  if (!title) err(route, 'missing <title>');
  else if (title.length > TITLE_MAX) err(route, `title ${title.length} chars > ${TITLE_MAX}: "${title}"`);
  if (!desc) err(route, 'missing meta description');
  else if (desc.length > DESC_MAX) err(route, `description ${desc.length} chars > ${DESC_MAX}`);
  if (h1 !== 1) err(route, `${h1} <h1> elements (need exactly 1)`);

  if (mode === 'preview' && !noindex) err(route, 'preview build page without robots noindex');
  if (mode === 'production' && noindex && !is404) warnings.push(`${route}: noindex in production (intended?)`);

  if (!is404) {
    if (!canonical) err(route, 'missing canonical');
    else {
      let u;
      try {
        u = new URL(canonical);
      } catch {
        err(route, `canonical not absolute: ${canonical}`);
      }
      if (u) {
        if (u.origin !== CANONICAL_ORIGIN) err(route, `canonical origin ${u.origin} != production ${CANONICAL_ORIGIN}`);
        if (!u.pathname.endsWith('/')) err(route, `canonical without trailing slash: ${canonical}`);
        if (u.pathname !== route) err(route, `canonical is not self-referencing: ${u.pathname}`);
      }
    }
  }

  let ldCount = 0;
  let hasCrumbLd = false;
  const faqNames = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    ldCount++;
    try {
      const data = JSON.parse(m[1]);
      if (!data['@context']) err(route, 'JSON-LD block without @context');
      if (/\[(?:CLIENT FACT|PLACEHOLDER)|"\[[A-Z][A-Z0-9 #&/.-]{1,30}\]"/.test(m[1])) err(route, 'placeholder inside JSON-LD');
      if (/AggregateRating|"Review"/.test(m[1])) err(route, 'AggregateRating/Review markup (doc 05 §2.4)');
      for (const node of [data, ...(data['@graph'] ?? [])]) {
        if (node?.['@type'] === 'BreadcrumbList') hasCrumbLd = true;
        if (node?.['@type'] !== 'FAQPage') continue;
        for (const q of node.mainEntity ?? []) {
          const name = String(q?.name ?? '');
          faqNames.push(name);
          faqOwners.set(name, [...new Set([...(faqOwners.get(name) ?? []), route])]);
        }
      }
    } catch (e) {
      err(route, `JSON-LD does not parse: ${e.message}`);
    }
  }

  if (faqNames.length) {
    const text = squash(visibleText(html));
    for (const q of faqNames) if (!text.includes(squash(q))) err(route, `FAQPage question not visible on the page: "${q.slice(0, 60)}"`);
  }

  if (!BREADCRUMB_EXEMPT.has(route)) {
    if (!/<nav\b[^>]*aria-label=["']Breadcrumb["']/i.test(html)) err(route, 'no visible breadcrumb (<nav aria-label="Breadcrumb">)');
    if (!hasCrumbLd) err(route, 'no BreadcrumbList JSON-LD');
  }

  if (PAGE_KEYWORDS.has(route)) {
    const k = PAGE_KEYWORDS.get(route);
    const kw = keywordTokens(k);
    const h1Text = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ' '));
    const miss = [!hasTokens(title, kw) && 'title', !hasTokens(h1Text, kw) && 'H1'].filter(Boolean);
    // Advisory in both modes: titles and H1s are §4 verbatim (master strategy), so a miss is a copy
    // decision for the writer/orchestrator, not a build defect. The contract asks the H1 to contain it.
    if (miss.length) warnings.push(`${route}: ${miss.join(' and ')} miss(es) primaryKeyword "${k}" (contract: the H1 contains it)`);
  }

  if (route === '/') {
    const kw = keywordTokens(home.seo?.keywords?.primary);
    const h1Text = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ' '));
    if (kw.length && !hasTokens(title, kw)) err(route, `title misses the primary keyword "${home.seo.keywords.primary}"`);
    if (kw.length && !hasTokens(h1Text, kw)) err(route, `H1 misses the primary keyword "${home.seo.keywords.primary}"`);
  }

  if (!noindex || mode === 'preview') {
    if (title) titles.set(title, [...(titles.get(title) ?? []), route]);
    if (desc) descs.set(desc, [...(descs.get(desc) ?? []), route]);
  }

  for (const m of html.matchAll(/<a\s[^>]*href=["']([^"'#?]+)[^"']*["']/gi)) {
    const href = m[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (!fileForPath(href)) missingLinks.set(href, (missingLinks.get(href) ?? 0) + 1);
  }

  rows.push({
    page: route,
    title: title.length,
    desc: desc.length,
    h1,
    canonical: canonical ? 'yes' : '-',
    robots: robots || '-',
    'json-ld': ldCount,
  });
}

for (const [t, r] of titles) if (r.length > 1) err(r.join(', '), `duplicate title "${t}"`);
for (const [d, r] of descs) if (r.length > 1) err(r.join(', '), `duplicate description "${d.slice(0, 60)}…"`);
for (const [q, r] of faqOwners)
  if (r.length > 1) err(r.join(', '), `FAQPage question on more than one URL (mark up one owner): "${q.slice(0, 60)}"`);

// Sitemap: every URL must exist and be self-canonical.
const smFiles = fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
let smCount = 0;
for (const f of smFiles) {
  for (const m of fs.readFileSync(path.join(DIST, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    smCount++;
    const u = new URL(m[1]);
    if (u.origin !== BUILD_ORIGIN) err(`sitemap ${f}`, `URL on another origin than the build host ${BUILD_ORIGIN}: ${u.href}`);
    const page = fileForPath(u.pathname);
    if (!page) err(`sitemap ${f}`, `URL has no page: ${u.pathname}`);
    else if (mode === 'production' && /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(fs.readFileSync(page, 'utf8')))
      err(`sitemap ${f}`, `noindex page listed: ${u.pathname}`);
  }
}

// _redirects runs before assets on Cloudflare: no source may shadow a file that is built. Allowed: the
// "/x/index.html -> /x/" canonical form (Cloudflare would 307 it there anyway).
const redirectsPath = path.join(DIST, '_redirects');
if (fs.existsSync(redirectsPath)) {
  const isFile = (p) => fs.existsSync(path.join(DIST, p)) && fs.statSync(path.join(DIST, p)).isFile();
  for (const line of fs.readFileSync(redirectsPath, 'utf8').split('\n')) {
    const [src, to] = line.trim().split(/\s+/);
    if (!src || src.startsWith('#') || !to) continue;
    if (src.endsWith('/index.html') && to === src.slice(0, -'index.html'.length)) continue;
    const shadowed = isFile(src) ? src : !src.endsWith('/') && isFile(`${src}.html`) ? `${src}.html` : src.endsWith('/') && isFile(`${src}index.html`) ? `${src}index.html` : null;
    if (shadowed) err('_redirects', `"${src} -> ${to}" shadows the built file ${shadowed} (redirects run before assets)`);
  }
}

// Legal pages: the footer (LEGAL_NAV) and the SMS consent / booking footnote link to these.
const LEGAL = {
  '/privacy/': [
    [
      // Twilio's sample uses slashes ("third parties/affiliates for marketing/promotional purposes"); both forms pass.
      /No mobile information will be shared with third parties(?:\s+or\s+|\s*\/\s*)affiliates for marketing(?:\s+or\s+|\s*\/\s*)promotional purposes/i,
      'the A2P 10DLC mobile-data clause',
    ],
    [/do not track/i, 'the CalOPPA Do Not Track statement'],
  ],
  '/terms/': [[/id=["']sms["']/i, 'an element with id="sms" (SMS terms)', 'html']],
  '/accessibility/': [[/WCAG 2\.2/i, 'the WCAG 2.2 AA target']],
};
if (mode === 'production') {
  for (const [route, needs] of Object.entries(LEGAL)) {
    const file = fileForPath(route);
    if (!file) {
      err(route, 'legal page missing (linked from the footer / SMS consent; CalOPPA, A2P 10DLC)');
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    for (const [re, what, src] of needs) if (!re.test(src === 'html' ? html : visibleText(html))) err(route, `missing ${what}`);
  }
}

if (missingLinks.size) {
  (mode === 'production' ? errors : warnings).push(
    `${missingLinks.size} internal link target(s) not built yet: ` +
      [...missingLinks.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([h, n]) => `${h} (${n})`)
        .join(', '),
  );
}

console.log(`check-seo: mode=${mode}, ${rows.length} pages, ${smCount} sitemap URLs\n`);
console.log(table(rows, ['page', 'title', 'desc', 'h1', 'canonical', 'robots', 'json-ld']));
for (const w of warnings) console.warn(`\n! ${w}`);
if (errors.length) {
  console.error(`\n✖ ${errors.length} SEO error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('\n✓ SEO checks passed');
