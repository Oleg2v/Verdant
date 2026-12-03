/**
 * Page content (docs/PAGE-CONTENT-CONTRACT.md): gated access to the `pages` collection, the routes it
 * builds, the area index gate and the link resolver. Templates use these, never getCollection('pages').
 *
 * A page builds when ALL of these hold:
 *   - its JSON is valid (Zod schema in src/content.config.ts) and sits in the family's folder;
 *   - status is live (published; review in preview only; draft never) and its `requires` gate passes
 *     (feature hvac -> hvacEnabled(); facts -> known in production);
 *   - its entity is live: service -> services.json entry passes getServices() (ice-maker-repair is
 *     status review there, HVAC needs the licence), brand -> brands.json, area -> areas.json with page:true.
 *
 * Production indexing (preview is noindex everywhere anyway):
 *   - /thanks/ is noindex and out of the sitemap;
 *   - a city page is indexed only when areaIndexable(): valid page + areas.json `ownerConfirmed: true`
 *     + at least one real job in the city (src/lib/jobs.ts; no job source = false). Otherwise it still
 *     builds, noindex, out of the sitemap, and every link to it degrades to plain text (linker()).
 *   - /guides/ is noindex while no guide is live.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { allowed } from './copy';
import { getAreas, getBrands, getServices, isLive, type Area } from './content';
import { IS_PREVIEW } from './mode';
import { jobsFor } from './jobs';
import { normalizePath, routes } from './site';

export type PageEntry = CollectionEntry<'pages'>;
export type Page = PageEntry['data'];
export type Family = Page['family'];
export type Section = Page['sections'][number];
export type Block = Section['blocks'][number];
export type BlockOf<T extends Block['type']> = Extract<Block, { type: T }>;
export type FaqItem = Page['faq'][number];
export type Source = Page['sources'][number];

export const FAMILY_FOLDER: Record<Family, string> = {
  service: 'services',
  brand: 'brands',
  area: 'areas',
  guide: 'guides',
  cost: 'misc',
  hub: 'hubs',
  page: 'misc',
  legal: 'legal',
};

export const HUB_IDS = ['services', 'brands', 'service-areas', 'guides'] as const;
export type HubId = (typeof HUB_IDS)[number];
export const HUB_ROUTE: Record<HubId, string> = {
  services: routes.services,
  brands: routes.brands,
  'service-areas': routes.areas,
  guides: routes.guides,
};

/** Slugs a top-level page (/<id>/) may never take: they belong to other routes. */
const RESERVED = new Set(['book', 'diagnose', 'fragments', 'og', 'admin', 'api', '404', 'index', ...HUB_IDS]);

export function routeOf(family: Family, id: string): string {
  switch (family) {
    case 'brand':
      return routes.brand(id);
    case 'area':
      return routes.area(id);
    case 'guide':
      return routes.guide(id);
    case 'hub':
      return HUB_ROUTE[id as HubId] ?? `/${id}/`;
    default:
      return `/${id}/`;
  }
}

let loaded: Promise<PageEntry[]> | undefined;

async function load(): Promise<PageEntry[]> {
  const [all, services, brands, areas] = await Promise.all([
    getCollection('pages'),
    getServices(),
    getBrands(),
    getAreas({ pages: true }),
  ]);
  const entity = {
    service: new Set(services.map((s) => s.id)),
    brand: new Set(brands.map((b) => b.id)),
    area: new Set(areas.map((a) => a.id)),
  };
  const out: PageEntry[] = [];
  for (const e of all) {
    const d = e.data;
    const file = `src/content/pages/${e.id}.json`;
    if (e.id !== `${FAMILY_FOLDER[d.family]}/${d.id}`) {
      throw new Error(`${file}: a "${d.family}" page with id "${d.id}" must be src/content/pages/${FAMILY_FOLDER[d.family]}/${d.id}.json`);
    }
    if (['page', 'cost', 'legal', 'service'].includes(d.family) && RESERVED.has(d.id)) {
      throw new Error(`${file}: id "${d.id}" is a reserved route`);
    }
    if (d.family === 'hub' && !(HUB_IDS as readonly string[]).includes(d.id)) {
      throw new Error(`${file}: hub id must be one of ${HUB_IDS.join(', ')}`);
    }
    if (!isLive(d.status) || !allowed(d)) continue;
    if ((d.family === 'service' || d.family === 'brand' || d.family === 'area') && !entity[d.family].has(d.id)) continue;
    out.push(e);
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

/** Live pages (all gates applied), optionally of one family. */
export async function getPages(family?: Family): Promise<PageEntry[]> {
  loaded ??= load();
  const all = await loaded;
  return family ? all.filter((p) => p.data.family === family) : all;
}

export async function getPage(family: Family, id: string): Promise<PageEntry | undefined> {
  return (await getPages(family)).find((p) => p.data.id === id);
}

/** Every route the site builds: home, booking, the four hubs (always) and every live page. */
export async function builtRoutes(): Promise<Set<string>> {
  const pages = await getPages();
  return new Set([
    routes.home,
    routes.book,
    ...Object.values(HUB_ROUTE),
    ...pages.filter((p) => p.data.family !== 'hub').map((p) => routeOf(p.data.family, p.data.id)),
  ]);
}

/** Area ids that count as "in" a city: the city and its sub-areas (areas.json parent). */
async function areaFamily(id: string): Promise<string[]> {
  const all = await getAreas();
  return [id, ...all.filter((a) => a.data.parent?.id === id).map((a) => a.id)];
}

/**
 * Area index gate (doc 04 §7.4). True only with a live page JSON, `ownerConfirmed: true` on the
 * areas.json entry and at least one real job in the city or its sub-areas. No job source -> false.
 */
export async function areaIndexable(id: string): Promise<boolean> {
  const [page, areas] = await Promise.all([getPage('area', id), getAreas({ pages: true })]);
  const area = areas.find((a) => a.id === id) as (Area & { data: { ownerConfirmed?: boolean } }) | undefined;
  if (!page || area?.data.ownerConfirmed !== true) return false;
  const ids = await areaFamily(id);
  return ids.some((a) => jobsFor({ area: a }).length > 0);
}

/**
 * Why a built route is noindex in PRODUCTION (null = indexable). Preview builds are noindex everywhere
 * (Head.astro); this only decides production robots, the sitemap and link degradation.
 */
export async function noindexReason(route: string): Promise<string | null> {
  const r = normalizePath(route);
  if (r === '/thanks/') return 'thank-you page';
  if (r === routes.guides && (await getPages('guide')).length === 0) return 'no guide is live yet';
  const m = r.match(/^\/service-areas\/([a-z0-9-]+)\/$/);
  if (m && !(await areaIndexable(m[1]!))) return 'area index gate (owner confirmation + a real job)';
  return null;
}

/**
 * Link resolver: `const link = await linker(); link('/service-areas/la-jolla/')` -> the href, or null
 * when the target is not built (or, in production, built but noindex). Render null as plain text.
 * Anchors (#x), queries and external URLs pass through.
 */
let linked: Promise<(href: string) => string | null> | undefined;
export function linker(): Promise<(href: string) => string | null> {
  linked ??= makeLinker();
  return linked;
}

async function makeLinker(): Promise<(href: string) => string | null> {
  const built = await builtRoutes();
  const hidden = new Set<string>();
  if (!IS_PREVIEW) for (const r of built) if (r !== routes.home && (await noindexReason(r))) hidden.add(r);
  return (href: string) => {
    if (!href.startsWith('/') || href.startsWith('//')) return href;
    const path = normalizePath(href);
    return built.has(path) && !hidden.has(path) ? href : null;
  };
}

/** "2026-12-03" -> "December 3, 2026" (Updated line). */
export function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** Hub copy defaults (master strategy §4, verbatim) used while hubs/<id>.json does not exist. */
export const HUB_DEFAULTS: Record<HubId, { title: string; description: string; h1: string; eyebrow: string; lead: string }> = {
  services: {
    title: 'Appliance Repair Services in San Diego | What We Fix',
    description:
      'Refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and built-ins: what we repair in San Diego and what every visit includes.',
    h1: 'What we repair',
    eyebrow: 'Services · San Diego',
    lead: 'Every machine we work on, grouped the way a technician sees them: what moves heat out, what makes heat, and what washes and drains.',
  },
  brands: {
    title: 'Appliance Brands We Repair in San Diego',
    description:
      'Sub-Zero, Wolf, Thermador, Miele and Viking to Samsung, LG, Whirlpool and GE: the brands we repair in San Diego, with model lines and common faults.',
    h1: 'Brands we repair',
    eyebrow: 'Brands · Independent service',
    lead: 'Built-in and luxury lines, premium European brands and the everyday names in most San Diego kitchens and laundry rooms.',
  },
  'service-areas': {
    title: 'Service Areas: San Diego & North County Appliance Repair',
    description:
      'Where we repair appliances: San Diego, La Jolla, Del Mar, Rancho Santa Fe, Encinitas, Carlsbad, Carmel Valley, Rancho Bernardo, Poway and more.',
    h1: 'Where we work: San Diego and North County',
    eyebrow: 'Service area',
    lead: 'The City of San Diego and coastal North County, with inland communities from Rancho Santa Fe to Poway and San Marcos.',
  },
  guides: {
    title: 'Appliance Repair Guides & Error Codes for Homeowners',
    description:
      'Troubleshooting guides, error codes and cost guides: what you can safely check yourself, what the fault usually is, and when to book a repair.',
    h1: 'Repair guides, error codes and cost guides',
    eyebrow: 'Guides',
    lead: 'Plain-language guides: the checks that are safe to do yourself, what the fault usually is, and the point where it’s time to book.',
  },
};
