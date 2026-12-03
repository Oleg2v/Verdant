// Shared helpers for the post-build checks (check-*.mjs, lh-batch.mjs). No dependencies.
import fs from 'node:fs';
import path from 'node:path';

export const DIST = path.resolve(process.env.DIST || 'dist');

export function assertDist() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    console.error(`No build found at ${DIST}. Run "npm run build" or "npm run build:preview" first.`);
    process.exit(2);
  }
}

/** preview | production, read from the generated dist/_headers (mode stamp, else X-Robots-Tag noindex on /*). */
export function buildMode() {
  const h = path.join(DIST, '_headers');
  if (!fs.existsSync(h)) return 'unknown';
  const s = fs.readFileSync(h, 'utf8');
  // The generator stamps the mode on line 1; fall back to the site-wide block (fragments are noindex in both modes).
  const stamp = s.match(/^#.*mode: (preview|production)/m)?.[1];
  if (stamp) return stamp;
  const all = s.match(/^\/\*\n((?:[ \t].*\n?)*)/m)?.[1] ?? '';
  return /X-Robots-Tag:\s*noindex/i.test(all) ? 'preview' : 'production';
}

export function walk(dir = DIST) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

/** All HTML pages as { file, route } where route is the public URL path ("/", "/about/", "/404.html"). */
export function htmlPages() {
  return walk()
    .filter((f) => f.endsWith('.html'))
    .map((file) => {
      const rel = '/' + path.relative(DIST, file).replace(/\\/g, '/');
      const route = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
      return { file, route };
    })
    .sort((a, b) => a.route.localeCompare(b.route));
}

/** Map a URL path to a file in dist the way Cloudflare's auto-trailing-slash does (null if none). */
export function fileForPath(urlPath) {
  const p = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const f = path.join(DIST, p);
  if (!f.startsWith(DIST)) return null;
  const cands = p.endsWith('/') ? [path.join(f, 'index.html')] : [f, `${f}.html`, path.join(f, 'index.html')];
  return cands.find((c) => fs.existsSync(c) && fs.statSync(c).isFile()) ?? null;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
export const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1));
    return ENTITIES[e] ?? m;
  });

/** Visible-ish text: strips script/style/svg title-less markup. Good enough for lint checks. */
export function visibleText(html) {
  return decode(
    html
      .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' '),
  ).trim();
}

export const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? '') : null;
};

export function table(rows, cols) {
  const head = `| ${cols.join(' | ')} |`;
  const sep = `|${cols.map(() => '---').join('|')}|`;
  return [head, sep, ...rows.map((r) => `| ${cols.map((c) => r[c] ?? '').join(' | ')} |`)].join('\n');
}
