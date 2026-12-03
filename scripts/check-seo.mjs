#!/usr/bin/env node
// SEO lint over dist/ (doc 04 §6.0.9, doc 07 §9): per page
//   title present and <= 60 chars · meta description present and <= 155 · exactly one <h1>
//   canonical: present, absolute, on the build's site origin, trailing slash, self-referencing
//   robots: preview = every page noindex; production = indexable (except 404 / noindex pages)
//   JSON-LD: every block parses, has @context, contains no placeholder
// Site: sitemap URLs exist and self-canonicalise; titles/descriptions unique; internal links that
// point at pages not built yet are reported (warning: other builders may still be adding them).
import fs from 'node:fs';
import path from 'node:path';
import { assertDist, attr, buildMode, decode, DIST, fileForPath, htmlPages, table } from './lib/dist.mjs';

assertDist();
const mode = buildMode();
const TITLE_MAX = 60;
const DESC_MAX = 155;
const errors = [];
const warnings = [];
const rows = [];
const titles = new Map();
const descs = new Map();
const missingLinks = new Map();
let origin = null;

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
        origin ??= u.origin;
        if (u.origin !== origin) err(route, `canonical origin ${u.origin} != ${origin}`);
        if (!u.pathname.endsWith('/')) err(route, `canonical without trailing slash: ${canonical}`);
        if (u.pathname !== route) err(route, `canonical is not self-referencing: ${u.pathname}`);
      }
    }
  }

  let ldCount = 0;
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    ldCount++;
    try {
      const data = JSON.parse(m[1]);
      if (!data['@context']) err(route, 'JSON-LD block without @context');
      if (/\[(?:CLIENT FACT|PLACEHOLDER)|"\[[A-Z][A-Z0-9 #&/.-]{1,30}\]"/.test(m[1])) err(route, 'placeholder inside JSON-LD');
      if (/AggregateRating|"Review"/.test(m[1])) err(route, 'AggregateRating/Review markup (doc 05 §2.4)');
    } catch (e) {
      err(route, `JSON-LD does not parse: ${e.message}`);
    }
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

  rows.push({ page: route, title: title.length, desc: desc.length, h1, canonical: canonical ? 'yes' : '-', robots: robots || '-', 'json-ld': ldCount });
}

for (const [t, r] of titles) if (r.length > 1) err(r.join(', '), `duplicate title "${t}"`);
for (const [d, r] of descs) if (r.length > 1) err(r.join(', '), `duplicate description "${d.slice(0, 60)}…"`);

// Sitemap: every URL must exist and be self-canonical.
const smFiles = fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
let smCount = 0;
for (const f of smFiles) {
  for (const m of fs.readFileSync(path.join(DIST, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    smCount++;
    const u = new URL(m[1]);
    if (origin && u.origin !== origin) err(`sitemap ${f}`, `URL on another origin: ${u.href}`);
    if (!fileForPath(u.pathname)) err(`sitemap ${f}`, `URL has no page: ${u.pathname}`);
  }
}

if (missingLinks.size) {
  warnings.push(
    `${missingLinks.size} internal link target(s) not built yet: ` +
      [...missingLinks.entries()].sort((a, b) => b[1] - a[1]).map(([h, n]) => `${h} (${n})`).join(', '),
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
