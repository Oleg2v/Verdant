// Prototype URL -> new URL redirects (doc 04 §6.10, doc 07 §9.7), written to dist/_redirects at build.
// Cloudflare Workers static assets apply _redirects BEFORE serving assets, so a rule must never match
// a path that is a real page here. That is why bare "/about" etc. are not listed (auto-trailing-slash
// already sends /about -> /about/), only their ".html" forms.
// Limits: 2,000 static rules (we emit ~650). One rule per line: "source destination status".

/** Prototype city hubs (doc 01 §3) -> new target. 301 unless noted. */
const CITY_TARGETS = {
  'la-jolla': '/service-areas/la-jolla/',
  'del-mar': '/service-areas/del-mar/',
  'solana-beach': '/service-areas/del-mar/',
  'rancho-santa-fe': '/service-areas/rancho-santa-fe/',
  'fairbanks-ranch': '/service-areas/rancho-santa-fe/',
  encinitas: '/service-areas/encinitas/',
  'cardiff-by-the-sea': '/service-areas/encinitas/',
  cardiff: '/service-areas/encinitas/',
  leucadia: '/service-areas/encinitas/',
  olivenhain: '/service-areas/encinitas/',
  carlsbad: '/service-areas/carlsbad/',
  'carmel-valley': '/service-areas/carmel-valley/',
  'torrey-hills': '/service-areas/carmel-valley/',
  'sorrento-valley': '/service-areas/carmel-valley/',
  'pacific-highlands-ranch': '/service-areas/carmel-valley/',
  'rancho-bernardo': '/service-areas/rancho-bernardo/',
  '4s-ranch': '/service-areas/rancho-bernardo/',
  'rancho-penasquitos': '/service-areas/rancho-penasquitos/',
  poway: '/service-areas/poway/',
  'san-marcos': '/service-areas/san-marcos/',
  'utc-university-city': '/service-areas/',
  utc: '/service-areas/',
};
/** Owner decision pending (doc 04 §7.5): temporary. */
const BOUNDARY_CITIES = ['escondido', 'oceanside', 'south-vista'];
const CITY_SERVICES = ['refrigerator', 'oven', 'cooktop', 'dishwasher', 'washer', 'dryer', 'built-in-refrigerator'];

/** Pages that exist (or will) at the same slug: only the .html form needs a rule. */
const SAME_SLUG_PAGES = ['about', 'contact', 'reviews', 'privacy', 'terms', 'service-areas'];

/**
 * Where a redirect lands when its page is not built (no page JSON yet, entity not live) or, in production,
 * is built but noindex (area index gate): the family hub, with a 302 so the rule can turn into the 301
 * once the page ships.
 * @param {string} to
 */
const hubFor = (to) => (to.startsWith('/service-areas/') ? '/service-areas/' : to.startsWith('/brands/') ? '/brands/' : to.startsWith('/guides/') ? '/guides/' : '/services/');

/**
 * @param {{ hvac: boolean, routes?: string[], noindex?: string[] }} opts hvac = HVAC pages are built (preview
 *   flag, or flag + CSLB in production); routes = every built page path ("/about/"), from astro:build:done;
 *   noindex = built routes whose robots meta says noindex (production only)
 * @returns {Array<[string, string, number]>}
 */
export function redirectRules({ hvac, routes = [], noindex = [] }) {
  /** @type {Array<[string, string, number]>} */
  const rules = [];
  const seen = new Set();
  const built = new Set(routes);
  const hidden = new Set(noindex);
  // Without a route list (unit use), every target counts as built.
  const live = (to) => !routes.length || to === '/' || !to.endsWith('/') || (built.has(to) && !hidden.has(to));
  // "/x", "/x/" and "/x.html" all go to the target. A target that is not live goes to its hub (302).
  // A source that is itself a built page is never redirected (_redirects runs before assets).
  // `exact` (canonical forms of a built page) skips the live check: a noindex page still answers its own URL.
  const add = (from, to, status = 301, forms = ['', '/', '.html'], exact = false) => {
    if (!exact && !live(to)) [to, status] = [hubFor(to), 302];
    for (const f of forms) {
      const src = from === '/' ? '/' : `${from}${f}`;
      if (src === to || seen.has(src) || built.has(src)) continue;
      seen.add(src);
      rules.push([src, to, status]);
    }
  };

  add('/index', '/', 301, ['.html']);
  // The prototype's sitemap URL (Search Console / Bing submissions) -> the new index.
  add('/sitemap', '/sitemap-index.xml', 301, ['.xml']);
  // Every built page: "/x", "/x.html" and "/x/index.html" -> "/x/" with a 301. Cloudflare's
  // auto-trailing-slash would answer them with a 307, and doc 04 §6.0.2 asks for permanent redirects.
  // Only directory routes: 404 is written as /404.html (no /404/ directory), so "/404 -> /404/" would shadow a
  // real file and loop with Cloudflare's auto-trailing-slash (/404/ -> 307 /404).
  for (const r of routes) {
    if (r === '/' || !r.endsWith('/') || /^\/(404|500)\/$/.test(r)) continue;
    const bare = r.slice(0, -1);
    add(bare, r, 301, ['', '.html'], true);
    add(`${r}index`, r, 301, ['.html'], true);
  }
  add('/san-diego', '/');
  add('/refrigerator', '/refrigerator-repair/');
  add('/washer-dryer', '/washer-repair/');
  add('/dishwasher', '/dishwasher-repair/');
  add('/oven-range-cooktop', '/oven-repair/');
  add('/luxury-appliances', '/luxury-appliance-repair/');
  add('/premium-service-candidates', '/luxury-appliance-repair/');
  // Only once the page exists: a .html form must not bounce to a hub.
  for (const p of SAME_SLUG_PAGES) if (live(`/${p}/`)) add(`/${p}`, `/${p}/`, 301, ['.html']);

  if (hvac) {
    add('/ac-repair', '/ac-repair/', 301, ['.html']);
    add('/heating-furnace', '/furnace-repair/');
    add('/heating-repair', '/furnace-repair/');
  } else {
    // Until the HVAC wave ships (CSLB licence): temporary, so the URLs can come back.
    add('/ac-repair', '/services/', 302);
    add('/furnace-repair', '/services/', 302);
    add('/heating-furnace', '/services/', 302);
    add('/heating-repair', '/services/', 302);
  }

  for (const [city, target] of Object.entries(CITY_TARGETS)) {
    add(`/${city}`, target);
    for (const s of CITY_SERVICES) add(`/${city}-${s}-repair`, target);
  }
  add('/rancho-penasquitos-washer-dryer-repair', CITY_TARGETS['rancho-penasquitos']);
  for (const city of BOUNDARY_CITIES) {
    add(`/${city}`, '/service-areas/', 302);
    for (const s of CITY_SERVICES) add(`/${city}-${s}-repair`, '/service-areas/', 302);
  }
  return rules;
}

/** Netlify/Cloudflare-compatible _redirects text. */
export function redirectsFile(opts) {
  const rules = redirectRules(opts);
  const w = Math.max(...rules.map(([s]) => s.length)) + 2;
  return (
    '# GENERATED by astro.config.mjs (src/lib/redirects.mjs). Do not edit dist/_redirects by hand.\n' +
    rules.map(([s, d, c]) => `${s.padEnd(w)}${d} ${c}`).join('\n') +
    '\n'
  );
}
