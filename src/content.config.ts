/**
 * Content layer (doc 07 §11.1, simplified). All entities are JSON in src/content/site/,
 * validated with Zod at build. The same files are later edited by the admin (doc 09).
 *
 * Singletons (business.json, home.json) are NOT collections: they are imported directly
 * and validated in src/lib/business.ts (the file() loader would split their keys into entries).
 *
 * Schemas are "loose": unknown keys are kept, so a builder can add a field to the JSON and
 * read it without editing this file. Validate anything structural here, though.
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { MACHINE_IDS, MACHINE_PARTS, type MachineId } from './lib/taxonomy';

/** published = live everywhere; review = built in preview only; draft = never built. */
export const status = z.enum(['draft', 'review', 'published']);
const temp = z.enum(['cold', 'heat', 'neutral']);
const machine = z.enum(MACHINE_IDS);
const isoDate = z.coerce.date();

/** Doc 04 §6.0.9: titles ≤ 60 chars, descriptions ≤ 155 (our check-seo limit). */
const seo = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(155),
  h1: z.string().min(3),
});

const services = defineCollection({
  loader: file('src/content/site/services.json'),
  schema: z.looseObject({
    name: z.string(),
    navLabel: z.string(),
    category: z.enum(['appliance', 'hvac']),
    machine,
    temp,
    appliances: z.array(z.string()).default([]),
    blurb: z.string().max(110),
    keyword: z.string().optional(),
    seo,
    /** hvac -> cslb: never built in production until business.licenses.cslb exists (doc 05 §5.2). */
    requiresLicense: z.enum(['bhgs', 'cslb']),
    ownerDecision: z.string().optional(),
    order: z.number().int(),
    status,
    wave: z.number().int().min(0).max(4),
    updatedAt: isoDate,
  }),
});

const brands = defineCollection({
  loader: file('src/content/site/brands.json'),
  schema: z.looseObject({
    name: z.string(),
    tier: z.enum(['luxury', 'premium', 'standard']),
    parent: reference('brands').optional(),
    products: z
      .array(z.object({ service: reference('services'), label: z.string().optional() }))
      .min(1),
    /** Must stay false unless documented (doc 05 §5.7, 16 CCR §2751(g)). */
    authorized: z.literal(false).default(false),
    seo,
    order: z.number().int(),
    status,
    updatedAt: isoDate,
  }),
});

const water = z.object({
  supplier: z.string(),
  hardness: z.string().nullable(),
  sourceUrl: z.url().nullable(),
  verified: z.boolean(),
});

const areas = defineCollection({
  loader: file('src/content/site/areas.json'),
  schema: z.looseObject({
    name: z.string(),
    kind: z.enum(['city', 'community', 'neighborhood']),
    parent: reference('areas').optional(),
    /** core = San Diego (the home page); primary = launch city page; boundary = owner decision; secondary = H2 inside a parent page only. */
    tier: z.enum(['core', 'primary', 'secondary', 'boundary']),
    exposure: z.enum(['coastal', 'inland']),
    zips: z.array(z.string().regex(/^9[12]\d{3}$/)),
    zipsVerified: z.boolean().default(false),
    /** Rough centroid, for the stylised AreaMap only. Never used as the business geo. */
    lat: z.number().min(32.5).max(33.6),
    lon: z.number().min(-117.6).max(-116.8),
    /** true = gets /service-areas/<id>/ (still subject to the doc 04 §7.4 uniqueness gate). */
    page: z.boolean(),
    /** Area index gate (src/lib/pages.ts areaIndexable): the owner confirms they work this city. Production
     *  city pages are indexed only with this flag, a valid page JSON and at least one real job. */
    ownerConfirmed: z.boolean().optional(),
    wikipedia: z.url().optional(),
    seo: seo.optional(),
    water: z.array(water).optional(),
    note: z.string().optional(),
    order: z.number().int(),
    status,
    updatedAt: isoDate,
  }),
});

const faqs = defineCollection({
  loader: file('src/content/site/faqs.json'),
  schema: z.looseObject({
    question: z.string(),
    /** Plain text (may contain simple Markdown links). Mark up only what is visible (doc 05 §3.6). */
    answer: z.string(),
    scope: z.enum(['global', 'home', 'service', 'brand', 'area', 'cost', 'booking', 'hvac']).default('global'),
    services: z.array(reference('services')).default([]),
    brands: z.array(reference('brands')).default([]),
    areas: z.array(reference('areas')).default([]),
    order: z.number().int().default(0),
    status: status.default('published'),
  }),
});

/** Diagnose troubleshooter states. Every published symptom with a `guide` must have a real static URL. */
const symptoms = defineCollection({
  loader: file('src/content/site/symptoms.json'),
  schema: z
    .looseObject({
      machine,
      service: reference('services'),
      /** Chip text, e.g. "Not cooling". */
      label: z.string(),
      title: z.string().optional(),
      summary: z.string().optional(),
      /** Likely parts, most likely first: part ids of this machine's diagram (src/lib/taxonomy.ts). */
      parts: z.array(z.string()).default([]),
      checks: z.array(z.string()).default([]),
      tryFirst: z.array(z.string()).default([]),
      stopIf: z.array(z.string()).default([]),
      brands: z.array(reference('brands')).default([]),
      /** Guide slug: /guides/<guide>/ */
      guide: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).optional(),
      order: z.number().int().default(0),
      status: status.default('published'),
    })
    .superRefine((s, ctx) => {
      const valid = MACHINE_PARTS[s.machine as MachineId] as readonly string[];
      for (const p of s.parts) {
        if (!valid.includes(p)) {
          ctx.addIssue({ code: 'custom', path: ['parts'], message: `Unknown part "${p}" for machine "${s.machine}"` });
        }
      }
    }),
});

// ---------------------------------------------------------------- page content (docs/PAGE-CONTENT-CONTRACT.md)
/**
 * Every v1 page except home and /book/: one JSON file in src/content/pages/<folder>/<id>.json, written by
 * copywriters and checked by scripts/check-page-content.mjs. The schema mirrors the contract loosely:
 * unknown keys are kept (writers may add `_notes` or new optional fields), required fields fail the build
 * with the file and path in the message. Gates (status, requires, HVAC, the area index gate) live in
 * src/lib/pages.ts, never here.
 */
const PAGE_FAMILIES = ['service', 'brand', 'area', 'guide', 'cost', 'hub', 'page', 'legal'] as const;
const kebab = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be kebab-case (a-z, 0-9, single hyphens)');
const copy = z.string().min(1, 'must not be empty');
/** Optional `requires` gate on any object (src/lib/copy.ts Requires). */
const requires = z
  .looseObject({
    facts: z.array(z.string()).optional(),
    claims: z.array(z.string()).optional(),
    feature: z.literal('hvac').optional(),
    sms: z.boolean().optional(),
    mode: z.literal('preview').optional(),
  })
  .optional();
const source = z.looseObject({
  label: copy,
  url: z.url({ protocol: /^https?$/, message: 'source url must be absolute (https://…)' }),
  year: z.coerce.string().optional(),
});
const sources = z.array(source);
/** Booking pre-fill: machine (or service id), brand id/name, symptom id or slug. */
const prefill = {
  machine: z.string().nullish(),
  brand: z.string().nullish(),
  symptom: z.string().nullish(),
};
const item = <T extends z.ZodRawShape>(shape: T) => z.looseObject({ ...shape, requires });

const block = z.discriminatedUnion('type', [
  item({ type: z.literal('p'), text: copy }),
  item({ type: z.literal('h3'), text: copy, id: kebab.optional() }),
  item({ type: z.literal('list'), items: z.array(copy).min(1), ordered: z.boolean().optional() }),
  item({
    type: z.literal('table'),
    caption: copy,
    head: z.array(z.string()).min(1),
    rows: z.array(z.array(z.coerce.string())).min(1),
    source: sources.optional(),
    numeric: z.array(z.number().int().min(0)).optional(),
  }),
  item({ type: z.literal('callout'), tone: z.enum(['safety', 'stop', 'note']), title: copy, text: z.string().optional(), items: z.array(copy).optional() }),
  item({
    type: z.literal('symptoms'),
    machine,
    items: z.array(item({ symptom: z.string(), more: z.string().optional(), check: z.array(copy).optional() })).min(1),
  }),
  item({ type: z.literal('diagram'), machine, exploded: z.boolean().optional(), highlight: z.array(z.string()).optional(), caption: copy }),
  item({ type: z.literal('types'), items: z.array(item({ name: copy, text: z.string().default('') })).min(1) }),
  item({
    type: z.literal('codes'),
    brand: copy,
    appliance: copy,
    caption: z.string().optional(),
    rows: z.array(z.looseObject({ code: z.coerce.string(), meaning: copy, check: copy, part: copy })).min(1),
    source: sources.min(1, 'codes need the manufacturer source'),
  }),
  item({ type: z.literal('steps'), items: z.array(item({ title: copy, text: z.string().default('') })).min(1) }),
  item({
    type: z.literal('stats'),
    items: z.array(item({ value: z.coerce.string(), label: copy, text: z.string().optional(), source: sources.optional() })).min(1),
  }),
  item({ type: z.literal('links'), kind: z.enum(['services', 'brands', 'areas', 'guides']), ids: z.array(z.string()).min(1), intro: z.string().optional() }),
  item({ type: z.literal('jobs'), machine: z.string().optional(), brand: z.string().optional(), area: z.string().optional() }),
  item({ type: z.literal('reviews'), area: z.string().optional() }),
  item({ type: z.literal('shared'), block: z.enum(['process', 'pricing', 'warranty']) }),
  item({ type: z.literal('cta'), text: copy, label: z.string().optional(), ...prefill, area: z.string().nullish(), source: copy }),
  item({ type: z.literal('zips') }),
  item({ type: z.literal('map'), area: z.string().optional() }),
  item({ type: z.literal('legal'), text: copy }),
]);

const section = item({
  id: kebab,
  h2: copy,
  eyebrow: z.string().optional(),
  intro: z.string().optional(),
  surface: z.enum(['paper', 'paper-2', 'ink']).default('paper'),
  temp: temp.optional(),
  blocks: z.array(block).default([]),
});

const pages = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/content/pages',
    generateId: ({ entry }) => entry.replace(/\.json$/, ''),
  }),
  schema: z
    .looseObject({
      id: kebab,
      family: z.enum(PAGE_FAMILIES),
      status,
      updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'updatedAt must be YYYY-MM-DD'),
      /** Contract extension: first publication date (Article datePublished). Default: updatedAt. */
      publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      requires,
      seo: z.looseObject({ title: copy, description: copy }),
      h1: copy,
      primaryKeyword: z.string().optional(),
      eyebrow: z.string().optional(),
      lead: z.string().optional(),
      hero: z
        .looseObject({
          machine: machine.optional(),
          highlight: z.array(z.string()).default([]),
          book: z.looseObject(prefill).nullish(),
        })
        .optional(),
      temp: temp.optional(),
      toc: z.boolean().optional(),
      sections: z.array(section).min(1, 'a page needs at least one section'),
      faq: z
        .array(item({ q: copy, a: copy, facts: z.array(z.string()).optional(), group: z.string().optional() }))
        .default([]),
      related: z
        .looseObject({
          services: z.array(z.string()).default([]),
          brands: z.array(z.string()).default([]),
          areas: z.array(z.string()).default([]),
          guides: z.array(z.string()).default([]),
        })
        .optional(),
      sources: sources.default([]),
      author: z.looseObject({ name: copy, role: z.string().optional() }).nullish(),
      /** Contract extension (area pages): the hero "city spec sheet" cards. Default: areas.json data. */
      spec: z
        .array(item({ value: z.coerce.string(), label: copy, text: z.string().optional(), source: sources.optional() }))
        .optional(),
    })
    .superRefine((p, ctx) => {
      const parts = (m: string | undefined) => (m ? (MACHINE_PARTS[m as MachineId] as readonly string[]) : []);
      for (const h of p.hero?.highlight ?? []) {
        if (!parts(p.hero?.machine).includes(h))
          ctx.addIssue({ code: 'custom', path: ['hero', 'highlight'], message: `part "${h}" is not in MACHINE_PARTS.${p.hero?.machine ?? '(no hero.machine)'}` });
      }
      p.sections.forEach((s, i) =>
        s.blocks.forEach((b, j) => {
          if (b.type !== 'diagram') return;
          for (const h of b.highlight ?? [])
            if (!parts(b.machine).includes(h))
              ctx.addIssue({ code: 'custom', path: ['sections', i, 'blocks', j, 'highlight'], message: `part "${h}" is not in MACHINE_PARTS.${b.machine}` });
        }),
      );
    }),
});

export const collections = { services, brands, areas, faqs, symptoms, pages };
