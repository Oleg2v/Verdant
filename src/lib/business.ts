/**
 * business.json, validated. Singleton facts used site-wide (NAP, licences, fee, warranty, hours).
 * Read facts through src/lib/facts.ts (placeholder-aware), not from here, in templates.
 */
import raw from '../content/site/business.json';
import { z } from 'astro/zod';

const str = z.string().min(1).nullable();
const e164 = z.string().regex(/^\+1\d{10}$/, 'E.164, e.g. +16195550123').nullable();
const day = z.enum(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
const hhmm = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const BusinessSchema = z.looseObject({
  brand: z.object({ name: z.string().min(1), short: z.string().min(1), legalName: str }),
  domain: z.object({ production: z.url(), preview: z.url() }),
  serviceRegion: z.object({ short: z.string(), long: z.string(), dispatchNote: str }),
  phone: z.object({ display: str, e164 }),
  smsEnabled: z.boolean().nullable(),
  sms: z.object({ e164 }),
  email: z.email().nullable(),
  address: z.object({ street: str, locality: str, region: z.string(), postalCode: str, country: z.string() }),
  /** The registered base only; never a fake centroid (doc 05 §3.1). */
  geo: z.object({ lat: z.number(), lon: z.number() }).nullable(),
  hours: z.array(z.object({ days: z.array(day).min(1), opens: hhmm, closes: hhmm })).nullable(),
  licenses: z.object({ bhgs: str, cslb: str, cslbClass: z.string() }),
  pricing: z.object({
    diagnosticFee: z.number().positive().nullable(),
    feeCreditedToRepair: z.boolean().nullable(),
    paymentMethods: z.array(z.string()).nullable(),
  }),
  warranty: z.object({
    summary: str,
    partsDays: z.number().int().positive().nullable(),
    laborDays: z.number().int().positive().nullable(),
  }),
  /** e.g. "within 2 business hours" (owner wording, verbatim). */
  responseTime: str,
  reviews: z.object({
    rating: z.number().min(1).max(5).nullable(),
    count: z.number().int().nonnegative().nullable(),
    sourceUrl: z.url().nullable(),
  }),
  foundedYear: z.number().int().min(1900).max(2100).nullable(),
  insured: z.boolean().nullable(),
  /** Only profiles that exist and match NAP (doc 05 §3.3). */
  sameAs: z.array(z.url()),
  features: z.object({ hvac: z.boolean() }),
  updatedAt: z.coerce.date(),
});

export type Business = z.infer<typeof BusinessSchema>;
export type Weekday = z.infer<typeof day>;

export const business: Business = BusinessSchema.parse(raw);
