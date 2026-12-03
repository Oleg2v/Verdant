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
import { file } from 'astro/loaders';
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

export const collections = { services, brands, areas, faqs, symptoms };
