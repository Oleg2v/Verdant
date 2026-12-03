#!/usr/bin/env node
// Byte budgets per page (doc 06 §9.1, doc 10 §5.4), measured on dist/ exactly as served:
//   HTML (zstd-3) <= 30 KB · critical CSS (zstd-3) <= 15 KB · JS executed on load (gzip) <= 15 KB
// zstd level 3 is what Cloudflare actually sends Chrome (not brotli q11), so it is the honest measure.
// Critical CSS = inline <style> + stylesheets linked in <head> (render-blocking). Stylesheets linked in
// <body> (below-fold sections, late chrome) do not block the first paint: reported as "late CSS" with
// their own budget (<= 15 KB) and counted in the first-view total.
//   preloaded font <= 70 KB · all fonts the page declares <= 85 KB · first view total <= 250 KB
// First view = HTML(zstd) + render/first-load JS(gz, with its static imports) + external CSS(zstd) + every font file the page
// declares (worst case) + eager <img>/<source> images. Lazy images and on-interaction JS are excluded.
// Preview builds carry markup production never ships (placeholder chips with tooltips, dashed claim markers,
// the preview ribbon, the empty reviews slot): about 0.6 KB zstd on home. They get a 1 KB HTML allowance;
// production is held to the plain 30 KB.
// Usage: node scripts/check-budgets.mjs [--only /,/services/]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { assertDist, attr, buildMode, DIST, htmlPages, table } from './lib/dist.mjs';

assertDist();
const KB = 1024;
const MODE = buildMode();
const BUDGET = {
  html: (MODE === 'preview' ? 31 : 30) * KB,
  css: 15 * KB,
  lateCss: 15 * KB,
  js: 15 * KB,
  preloadFont: 70 * KB,
  fonts: 85 * KB,
  total: 250 * KB,
};
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;

const br = (b) => zlib.zstdCompressSync(b, { params: { [zlib.constants.ZSTD_c_compressionLevel]: 3 } }).length;
const gz = (b) => zlib.gzipSync(b, { level: 9 }).length;
const fileOf = (url) => {
  const p = path.join(DIST, decodeURIComponent(url.split(/[?#]/)[0]));
  return p.startsWith(DIST) && fs.existsSync(p) && fs.statSync(p).isFile() ? p : null;
};
const sizeOf = (url) => {
  const f = fileOf(url);
  return f ? fs.statSync(f).size : 0;
};
const fmt = (n) => `${(n / KB).toFixed(1)}`;

const rows = [];
let fail = 0;
for (const { file, route } of htmlPages()) {
  if (only && !only.includes(route)) continue;
  const html = fs.readFileSync(file);
  const s = html.toString('utf8');
  const htmlBr = br(html);

  const inlineCss = [...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('');
  const cssBr = inlineCss ? br(Buffer.from(inlineCss)) : 0;
  const headEnd = s.search(/<\/head>/i);
  const linked = (from, to) =>
    [...s.slice(from, to).matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi)]
      .map((m) => attr(m[0], 'href'))
      .filter(Boolean)
      .reduce((t, u) => t + (fileOf(u) ? br(fs.readFileSync(fileOf(u))) : 0), 0);
  const headCss = linked(0, headEnd);
  const lateCss = linked(headEnd, s.length);
  const extCss = headCss + lateCss;

  // JS that runs on load: module/classic scripts (inline + src), not JSON data blocks or speculation rules.
  let js = 0;
  const counted = new Set();
  for (const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const type = (attr(`<x ${attrs}>`, 'type') ?? '').toLowerCase();
    if (type && !['module', 'text/javascript', 'application/javascript'].includes(type)) continue;
    const src = attr(`<x ${attrs}>`, 'src');
    if (src) js += fileOf(src) ? gz(fs.readFileSync(fileOf(src))) : 0;
    else js += gz(Buffer.from(m[2]));
    // Static imports (import"…" / from"…") load with the script: count each chunk once.
    const queue = [src ? fs.readFileSync(fileOf(src) ?? '/dev/null', 'utf8') : m[2]];
    while (queue.length) {
      const code = queue.pop();
      for (const im of code.matchAll(/(?:\bimport|\bfrom)\s*["'](\/_astro\/[^"']+\.js)["']/g)) {
        if (counted.has(im[1]) || !fileOf(im[1])) continue;
        counted.add(im[1]);
        const buf = fs.readFileSync(fileOf(im[1]));
        js += gz(buf);
        queue.push(buf.toString('utf8'));
      }
    }
  }
  // Static imports of those modules (Vite chunks) are fetched on load too.
  for (const m of s.matchAll(/<link[^>]+rel=["']modulepreload["'][^>]*>/gi)) {
    const u = attr(m[0], 'href');
    if (u && fileOf(u) && !counted.has(u)) js += gz(fs.readFileSync(fileOf(u)));
  }

  const preloadFonts = [...s.matchAll(/<link[^>]+rel=["']preload["'][^>]*as=["']font["'][^>]*>/gi)].map((m) => attr(m[0], 'href'));
  const preloadFont = preloadFonts.reduce((t, u) => t + sizeOf(u), 0);
  const fontUrls = new Set([...inlineCss.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map((m) => m[1]));
  const fonts = [...fontUrls].reduce((t, u) => t + sizeOf(u), 0);

  let images = 0;
  for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
    if (/loading=["']lazy["']/i.test(m[0])) continue;
    const u = attr(m[0], 'src');
    if (u?.startsWith('/')) images += sizeOf(u);
  }

  const total = htmlBr + extCss + js + fonts + images;
  const checks = { html: htmlBr, css: cssBr + headCss, lateCss, js, preloadFont, fonts, total };
  const over = Object.entries(checks)
    .filter(([k, v]) => v > BUDGET[k])
    .map(([k]) => k);
  if (over.length) fail++;
  rows.push({
    page: route,
    'HTML zstd': fmt(htmlBr),
    'critical CSS': fmt(cssBr + headCss),
    'late CSS': fmt(lateCss),
    'JS gz': fmt(js),
    'preload font': fmt(preloadFont),
    fonts: fmt(fonts),
    'img (eager)': fmt(images),
    'first view': fmt(total),
    status: over.length ? `OVER: ${over.join(', ')}` : 'ok',
  });
}

console.log(
  `check-budgets (KB, zstd-3 / gzip, ${MODE} build): HTML<=${fmt(BUDGET.html)}${MODE === 'preview' ? ' (30 + 1 preview allowance)' : ''} critical CSS<=${fmt(BUDGET.css)} late CSS<=${fmt(BUDGET.lateCss)} JS<=${fmt(BUDGET.js)} ` +
    `preload font<=${fmt(BUDGET.preloadFont)} fonts<=${fmt(BUDGET.fonts)} first view<=${fmt(BUDGET.total)}\n`,
);
console.log(table(rows, Object.keys(rows[0] ?? { page: '' })));
if (fail) {
  console.error(`\n✖ ${fail} page(s) over budget`);
  process.exit(1);
}
console.log('\n✓ all pages within budget');
