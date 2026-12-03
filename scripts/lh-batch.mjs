#!/usr/bin/env node
// Batch Lighthouse audit of the static build with PSI-equivalent settings (adapted from doc 10 §5.3).
// Serves dist/ through a small Cloudflare-Workers-static-assets look-alike:
//   _redirects (applied before assets) · _headers (incl. X-Robots-Tag in preview) · html_handling
//   "auto-trailing-slash" (307 to the canonical form) · not_found_handling "404-page" · zstd level 3
//   (what Cloudflare sends Chrome) or brotli q4. --origin https://host audits a deployed site instead
//   (edge injections such as analytics beacons only show up there).
// Preview builds are noindex by design, so the "is-crawlable" audit is skipped for them (reported).
//
// Usage: node scripts/lh-batch.mjs [--runs 3] [--forms mobile,desktop] [--only /,/about/] [--min 100]
//        [--cpu 4] [--html] [--out reports/lighthouse] [--port 4173] [--serve]   (--serve: server only)
//        [--origin https://sd-repair.kikkey.com]   (audit the deployed site; page list from the local dist)
// Exit 1 if any category on any page/form is below --min.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { parseArgs } from 'node:util';
import { assertDist, buildMode, DIST, htmlPages, table } from './lib/dist.mjs';

const { values: a } = parseArgs({
  options: {
    runs: { type: 'string', default: '3' },
    forms: { type: 'string', default: 'mobile,desktop' },
    cpu: { type: 'string' },
    min: { type: 'string', default: '100' },
    only: { type: 'string' },
    exclude: { type: 'string', default: '/admin,/404.html' },
    out: { type: 'string', default: 'reports/lighthouse' },
    html: { type: 'boolean', default: false },
    port: { type: 'string', default: '4173' },
    serve: { type: 'boolean', default: false },
    origin: { type: 'string' },
  },
});

assertDist();
const PORT = Number(a.port);
const RUNS = Math.max(1, Number(a.runs));
const MIN = Number(a.min);
const MODE = buildMode();
const CATS = ['performance', 'accessibility', 'best-practices', 'seo'];

// ---------------------------------------------------------------- 1. Cloudflare-like static server
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.avif': 'image/avif',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm', '.mp4': 'video/mp4', '.webm': 'video/webm',
};
const COMPRESSIBLE = /\.(html|css|js|mjs|json|svg|txt|xml|webmanifest|ico)$/;

/** _headers: [{ re, headers: [[name, value]] }] (only `*` splats; enough for our generated file). */
function parseHeaders() {
  const f = path.join(DIST, '_headers');
  if (!fs.existsSync(f)) return [];
  const rules = [];
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      rules.push({ re: new RegExp(`^${line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`), headers: [] });
    } else {
      const i = line.indexOf(':');
      rules.at(-1)?.headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
    }
  }
  return rules;
}
/** _redirects: Map(source -> [dest, status]) for static rules. */
function parseRedirects() {
  const f = path.join(DIST, '_redirects');
  const map = new Map();
  if (!fs.existsSync(f)) return map;
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const [src, dest, code = '302'] = t.split(/\s+/);
    map.set(src, [dest, Number(code)]);
  }
  return map;
}
const HEADER_RULES = parseHeaders();
const REDIRECTS = parseRedirects();
const brCache = new Map();
const isFile = (p) => fs.existsSync(p) && fs.statSync(p).isFile();

function resolve(pathname) {
  // -> { file, status } | { redirect }
  const rel = decodeURIComponent(pathname);
  const abs = path.join(DIST, rel);
  if (!abs.startsWith(DIST)) return null;
  if (rel.endsWith('/index.html')) return { redirect: rel.slice(0, -'index.html'.length) };
  if (rel.endsWith('.html') && rel !== '/404.html') {
    const bare = rel.slice(0, -5);
    if (isFile(abs)) return { redirect: bare };
  }
  if (rel.endsWith('/')) {
    if (isFile(path.join(abs, 'index.html'))) return { file: path.join(abs, 'index.html') };
    if (rel !== '/' && isFile(`${abs.slice(0, -1)}.html`)) return { redirect: rel.slice(0, -1) };
    return null;
  }
  if (isFile(abs)) return { file: abs };
  if (isFile(`${abs}.html`)) return { file: `${abs}.html` };
  if (isFile(path.join(abs, 'index.html'))) return { redirect: `${rel}/` };
  return null;
}

function send(req, res, status, file, extra = {}) {
  const url = new URL(req.url, 'http://x');
  const headers = { 'cache-control': 'public, max-age=0, must-revalidate', ...extra };
  for (const r of HEADER_RULES) if (r.re.test(url.pathname)) for (const [k, v] of r.headers) headers[k.toLowerCase()] = v;
  if (!file) {
    res.writeHead(status, headers);
    return res.end();
  }
  const ext = path.extname(file);
  headers['content-type'] ??= TYPES[ext] || 'application/octet-stream';
  let body = fs.readFileSync(file);
  const ae = req.headers['accept-encoding'] || '';
  const enc = COMPRESSIBLE.test(ext) ? (/\bzstd\b/.test(ae) && zlib.zstdCompressSync ? 'zstd' : /\bbr\b/.test(ae) ? 'br' : null) : null;
  if (enc) {
    const key = `${enc}:${file}`;
    if (!brCache.has(key))
      brCache.set(
        key,
        enc === 'zstd'
          ? zlib.zstdCompressSync(body, { params: { [zlib.constants.ZSTD_c_compressionLevel]: 3 } })
          : zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }),
      );
    body = brCache.get(key);
    headers['content-encoding'] = enc;
  }
  headers.vary = 'Accept-Encoding';
  headers['content-length'] = body.length;
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const rd = REDIRECTS.get(url.pathname);
  if (rd) return send(req, res, rd[1], null, { location: rd[0] + url.search });
  const r = resolve(url.pathname);
  if (r?.redirect) return send(req, res, 307, null, { location: r.redirect + url.search });
  if (r?.file) return send(req, res, 200, r.file);
  const nf = path.join(DIST, '404.html');
  return send(req, res, 404, isFile(nf) ? nf : null);
});
if (!a.origin) await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const ORIGIN = a.origin ? a.origin.replace(/\/$/, '') : `http://localhost:${PORT}`;
if (a.serve) {
  console.log(`serving ${DIST} (${MODE}) at ${ORIGIN}  (Ctrl-C to stop)`);
  await new Promise(() => {});
}

// ---------------------------------------------------------------- 2. pages
const excludes = a.exclude.split(',').filter(Boolean);
let pages = a.only ? a.only.split(',') : htmlPages().map((p) => p.route);
pages = pages.filter((p) => !excludes.some((x) => p === x || p.startsWith(`${x}/`)));

// ---------------------------------------------------------------- 3. Lighthouse
const [{ default: lighthouse, desktopConfig }, chromeLauncher, { computeMedianRun }] = await Promise.all([
  import('lighthouse'),
  import('chrome-launcher'),
  import('lighthouse/core/lib/median-run.js'),
]);
const chromePath = process.env.CHROME_PATH || ['/opt/pw-browsers/chromium', '/usr/bin/google-chrome'].find((p) => fs.existsSync(p));
const chromeFlags = ['--headless=new', '--disable-dev-shm-usage'];
if (process.getuid?.() === 0) chromeFlags.push('--no-sandbox');
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags });

// Preview builds are noindex by design (X-Robots-Tag + meta robots): is-crawlable cannot pass there.
const skipAudits = MODE === 'preview' ? ['is-crawlable'] : [];
const configs = {
  mobile: {
    extends: 'lighthouse:default',
    settings: { onlyCategories: CATS, skipAudits, ...(a.cpu ? { throttling: { cpuSlowdownMultiplier: Number(a.cpu) } } : {}) },
  },
  desktop: {
    ...desktopConfig,
    settings: { ...desktopConfig.settings, onlyCategories: CATS, skipAudits },
  },
};

await lighthouse(ORIGIN + pages[0], { port: chrome.port, logLevel: 'error' }, configs.mobile); // warm-up, discarded
const rows = [];
let lhVersion = '?';
fs.mkdirSync(a.out, { recursive: true });
for (const form of a.forms.split(',')) {
  for (const p of pages) {
    const results = [];
    for (let i = 0; i < RUNS; i++) {
      const r = await lighthouse(ORIGIN + p, { port: chrome.port, logLevel: 'error', output: 'html' }, configs[form]);
      if (r?.lhr && !r.lhr.runtimeError) results.push(r);
      else console.error(`! ${form} ${p} run ${i + 1}: ${r?.lhr?.runtimeError?.message}`);
    }
    if (!results.length) {
      rows.push({ page: p, form, error: true });
      continue;
    }
    const lhr = computeMedianRun(results.map((r) => r.lhr));
    const median = results.find((r) => r.lhr === lhr);
    const s = (id) => Math.round((lhr.categories[id]?.score ?? 0) * 100);
    const m = (id) => lhr.audits[id]?.numericValue ?? NaN;
    const failing = CATS.flatMap((c) =>
      lhr.categories[c].auditRefs.filter((ref) => ref.weight > 0 && (lhr.audits[ref.id].score ?? 1) < 1).map((ref) => ref.id),
    );
    const consoleErrors = lhr.audits['errors-in-console']?.details?.items ?? [];
    lhVersion = lhr.lighthouseVersion;
    rows.push({
      page: p,
      form,
      perf: s('performance'),
      a11y: s('accessibility'),
      bp: s('best-practices'),
      seo: s('seo'),
      fcp: m('first-contentful-paint'),
      lcp: m('largest-contentful-paint'),
      tbt: m('total-blocking-time'),
      cls: m('cumulative-layout-shift'),
      si: m('speed-index'),
      bytes: m('total-byte-weight'),
      consoleErrors: consoleErrors.length,
      failing: [...new Set(failing)],
    });
    if (a.html) fs.writeFileSync(path.join(a.out, `${form}${p.replace(/\//g, '_') || '_'}.html`), median.report);
    for (const e of consoleErrors) console.error(`  console error on ${form} ${p}: ${e.description ?? e.source}`);
    console.error(`done ${form} ${p}`);
  }
}
await chrome.kill();
if (server.listening) server.close();

// ---------------------------------------------------------------- 4. report
const sec = (v) => (Number.isFinite(v) ? `${(v / 1000).toFixed(2)}s` : '-');
const out = rows.map((r) =>
  r.error
    ? { page: r.page, form: r.form, Perf: 'ERROR' }
    : {
        page: r.page,
        form: r.form,
        Perf: r.perf,
        A11y: r.a11y,
        BP: r.bp,
        SEO: r.seo,
        FCP: sec(r.fcp),
        LCP: sec(r.lcp),
        TBT: `${Math.round(r.tbt)}ms`,
        CLS: r.cls.toFixed(3),
        SI: sec(r.si),
        KB: (r.bytes / 1024).toFixed(0),
        'console errors': r.consoleErrors,
        'failing audits': r.failing.join(', ') || '-',
      },
);
const md = [
  `Lighthouse ${lhVersion} | build: ${MODE}${MODE === 'preview' ? ' (is-crawlable skipped: noindex by design)' : ''} | ` +
    `runs/page: ${RUNS} (median) | mobile CPU x${a.cpu || 4} | ${new Date().toISOString()}`,
  '',
  table(out, ['page', 'form', 'Perf', 'A11y', 'BP', 'SEO', 'FCP', 'LCP', 'TBT', 'CLS', 'SI', 'KB', 'console errors', 'failing audits']),
].join('\n');
fs.writeFileSync(path.join(a.out, 'summary.md'), `${md}\n`);
fs.writeFileSync(path.join(a.out, 'summary.json'), JSON.stringify(rows, null, 2));
console.log(md);
const bad = rows.filter((r) => r.error || r.consoleErrors > 0 || [r.perf, r.a11y, r.bp, r.seo].some((v) => v < MIN));
if (bad.length) {
  console.error(`\n✖ ${bad.length} page/form combination(s) below ${MIN} or with console errors`);
  process.exit(1);
}
console.log(`\n✓ all ${rows.length} page/form combinations at ${MIN}, zero console errors`);
