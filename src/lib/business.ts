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
  brand: z.looseObject({
    /** Advertised while HVAC is enabled (flag + CSLB licence in production). */
    name: z.string().min(1),
    /** Advertised when HVAC is off: no HVAC words without a C-20 licence (B&P §7027.1). */
    nameApplianceOnly: z.string().min(1),
    short: z.string().min(1),
    legalName: str,
    /** true = the owner confirmed the name matches the BHGS certificate, CSLB licence and A2P brand. */
    confirmed: z.boolean().nullable(),
  }),
  domain: z.object({ production: z.url(), preview: z.url() }),
  serviceRegion: z.object({ short: z.string(), long: z.string(), dispatchNote: str }),
  phone: z.object({ display: str, e164 }),
  smsEnabled: z.boolean().nullable(),
  sms: z.object({ e164, maxPerRequest: z.number().int().positive().nullable() }),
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
  warranty: z.looseObject({
    /** Deprecated (free text cannot prove 16 CCR §2751(b) term + guarantor). Must stay null. */
    summary: str,
    partsDays: z.number().int().positive().nullable(),
    laborDays: z.number().int().positive().nullable(),
    /** e.g. "Excludes cosmetic parts and damage from misuse." (owner wording) */
    exclusions: str,
  }),
  /** e.g. "within 2 business hours" (owner wording, verbatim). */
  responseTime: str,
  reviews: z.object({
    rating: z.number().min(1).max(5).nullable(),
    count: z.number().int().nonnegative().nullable(),
    /** One platform only, e.g. "Google". Never a blended rating (FTC, doc 05 §2.4). */
    platform: str,
    /** "December 2026": when rating + count were read. */
    asOf: str,
    sourceUrl: z.url().nullable(),
  }),
  foundedYear: z.number().int().min(1900).max(2100).nullable(),
  insured: z.boolean().nullable(),
  /** Owner-attested policy claims (see business.json $comment). null = unconfirmed. */
  policies: z.looseObject({
    noTripOrOtherFees: z.boolean().nullable(),
    declineFeeOnly: z.boolean().nullable(),
    repairOnly: z.boolean().nullable(),
    brandsConfirmed: z.boolean().nullable(),
    driveTimeRouting: z.boolean().nullable(),
    returnsReplacedParts: z.boolean().nullable(),
    inHomeOnly: z.boolean().nullable(),
    noSecondVisitFee: z.boolean().nullable(),
  }),
  parts: z.object({ leadTime: str }),
  /** e.g. "Employees, background-checked" (owner wording, only if true). */
  team: z.object({ summary: str }),
  /** Only profiles that exist and match NAP (doc 05 §3.3). */
  sameAs: z.array(z.url()),
  features: z.object({ hvac: z.boolean() }),
  updatedAt: z.coerce.date(),
});

export type Business = z.infer<typeof BusinessSchema>;
export type Weekday = z.infer<typeof day>;

export const business: Business = BusinessSchema.parse(raw);
