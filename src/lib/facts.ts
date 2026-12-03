/**
 * Facts helper (doc 07 §11.3). The ONLY way templates should print a business fact.
 *
 *   fact('phone.display')   -> "(619) 555-0123"          when known
 *                            -> "[PHONE]"                 in preview, when null (render with <Fact k=.../>)
 *                            -> throws MissingFactError   in production, when null
 *
 * Second line of defence: scripts/check-placeholders.mjs fails a production dist that still
 * contains a placeholder token or a .fact-slot element.
 */
import { business, type Weekday } from './business';
import { IS_PREVIEW } from './mode';
import { getPath, isMissing } from './facts-guard.mjs';

/** Every printable fact and its placeholder label. Derived keys are computed below. */
export const FACT_LABELS = {
  'brand.legalName': 'LEGAL NAME',
  'phone.display': 'PHONE',
  'phone.e164': 'PHONE',
  'sms.e164': 'SMS NUMBER',
  /** Derived: sms.e164 formatted like a US phone number, else phone.display (texts go to the main line). */
  'sms.display': 'TEXT NUMBER',
  email: 'EMAIL',
  'address.street': 'STREET ADDRESS',
  'address.locality': 'CITY',
  'address.postalCode': 'ZIP',
  'address.full': 'ADDRESS',
  hours: 'HOURS',
  'licenses.bhgs': 'BHGS REG #',
  'licenses.cslb': 'CSLB LIC #',
  'pricing.diagnosticFee': 'DIAGNOSTIC FEE',
  'pricing.feeCreditedToRepair': 'FEE CREDIT POLICY',
  'pricing.paymentMethods': 'PAYMENT METHODS',
  // warranty.summary is deprecated (business.json keeps it null; facts-guard rejects a value): the warranty
  // sentence is built from partsDays + laborDays + brand.legalName (16 CCR §2751(b)).
  'warranty.partsDays': 'PARTS WARRANTY DAYS',
  'warranty.laborDays': 'LABOR WARRANTY DAYS',
  responseTime: 'RESPONSE TIME',
  'reviews.rating': 'RATING',
  'reviews.count': 'REVIEW COUNT',
  foundedYear: 'YEAR FOUNDED',
  insured: 'INSURANCE',
  'serviceRegion.dispatchNote': 'DISPATCH NOTE',
  'brand.confirmed': 'NAME CONFIRMED',
  'reviews.platform': 'REVIEW PLATFORM',
  'reviews.asOf': 'AS OF DATE',
  'reviews.sourceUrl': 'REVIEWS LINK',
  'warranty.exclusions': 'WARRANTY EXCLUSIONS',
  'sms.maxPerRequest': 'MAX MESSAGES',
  'parts.leadTime': 'PARTS LEAD TIME',
  'team.summary': 'WHO COMES',
  // Owner-attested policy claims: render through {{claim:KEY|TEXT}} (src/lib/copy.ts), not as chips.
  'policies.noTripOrOtherFees': 'POLICY NO TRIP FEE',
  'policies.declineFeeOnly': 'POLICY DECLINE = FEE ONLY',
  'policies.repairOnly': 'POLICY REPAIR ONLY',
  'policies.brandsConfirmed': 'POLICY BRANDS',
  'policies.driveTimeRouting': 'POLICY DRIVE TIME',
  'policies.returnsReplacedParts': 'POLICY PARTS RETURNED',
  'policies.inHomeOnly': 'POLICY IN-HOME',
  'policies.noSecondVisitFee': 'POLICY RETURN VISIT',
} as const;

export type FactKey = keyof typeof FACT_LABELS;

export class MissingFactError extends Error {
  constructor(key: FactKey) {
    super(
      `Client fact "${key}" is missing: production build blocked. Fill it in src/content/site/business.json, ` +
        'or build a preview (PUBLIC_PREVIEW=1).',
    );
    this.name = 'MissingFactError';
  }
}

const DAY_NAMES: Record<Weekday, string> = { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun' };
const DAY_ORDER: Weekday[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function clock(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

function dayRange(days: Weekday[]): string {
  const idx = days.map((d) => DAY_ORDER.indexOf(d)).sort((a, b) => a - b);
  const contiguous = idx.every((v, i) => i === 0 || v === (idx[i - 1] ?? -2) + 1);
  const first = DAY_ORDER[idx[0] ?? 0] as Weekday;
  const last = DAY_ORDER[idx[idx.length - 1] ?? 0] as Weekday;
  if (idx.length > 2 && contiguous) return `${DAY_NAMES[first]}–${DAY_NAMES[last]}`;
  return idx.map((i) => DAY_NAMES[DAY_ORDER[i] as Weekday]).join(', ');
}

function lookup(key: FactKey): unknown {
  switch (key) {
    case 'address.full': {
      const a = business.address;
      if (!a.street || !a.locality || !a.postalCode) return null;
      return `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`;
    }
    case 'sms.display': {
      const n = business.sms.e164;
      const m = typeof n === 'string' ? n.match(/^\+1(\d{3})(\d{3})(\d{4})$/) : null;
      if (m) return `(${m[1]}) ${m[2]}-${m[3]}`;
      if (typeof n === 'string' && n) return n;
      return business.phone.display;
    }
    case 'hours': {
      if (!business.hours?.length) return null;
      return business.hours.map((h) => `${dayRange(h.days)} ${clock(h.opens)}–${clock(h.closes)}`).join(' · ');
    }
    default:
      return getPath(business, key);
  }
}

function format(key: FactKey, v: unknown): string {
  if (key === 'pricing.diagnosticFee' && typeof v === 'number') {
    return `$${Number.isInteger(v) ? v : v.toFixed(2)}`;
  }
  if (key === 'reviews.rating' && typeof v === 'number') return v.toFixed(1);
  if (typeof v === 'number') return v.toLocaleString('en-US');
  if (typeof v === 'boolean') return v ? 'yes' : 'no';
  if (Array.isArray(v)) return v.join(', ');
  return String(v);
}

/** Raw value or null. Never throws. Use for logic (schema, conditionals), not for printing. */
export function factValue(key: FactKey): unknown {
  const v = lookup(key);
  return isMissing(v) ? null : v;
}

export function hasFact(key: FactKey): boolean {
  return factValue(key) !== null;
}

/** "[PHONE]": the visible preview placeholder for a fact. */
export function factToken(key: FactKey): string {
  return `[${FACT_LABELS[key]}]`;
}

/** Display string. Preview: placeholder token when missing. Production: throws when missing. */
export function fact(key: FactKey): string {
  const v = factValue(key);
  if (v === null) {
    if (IS_PREVIEW) return factToken(key);
    throw new MissingFactError(key);
  }
  return format(key, v);
}

/** True for strings produced by factToken(). */
export function isPlaceholder(s: string): boolean {
  return /^\[[A-Z0-9 #&/.-]+\]$/.test(s);
}

// ---------------------------------------------------------------- brand + derived helpers

/**
 * The advertised trade name. The HVAC name only while HVAC is enabled (flag + CSLB C-20 licence in
 * production); otherwise the appliance-only name, so no page advertises HVAC without a licence
 * (B&P §7027.1). Print the brand only through this (or `brand.name`, which is the same value).
 */
export function brandName(): string {
  return hvacEnabled() ? business.brand.name : business.brand.nameApplianceOnly;
}

const advertised = brandName();
export const brand = {
  name: advertised,
  short: business.brand.short,
  /** "Appliance & HVAC" / "Appliance": the part of the name before the short form */
  prefix: advertised.replace(business.brand.short, '').trim(),
} as const;

export const serviceRegion = business.serviceRegion;

/** tel: URL. Preview with no number: bare "tel:" (valid, crawlable, dials nothing). */
export function telHref(): string {
  const n = factValue('phone.e164');
  if (n) return `tel:${n}`;
  if (IS_PREVIEW) return 'tel:';
  throw new MissingFactError('phone.e164');
}

/** Text button only when the owner confirmed the number accepts SMS (doc 06 §8.2, TCPA/A2P doc 05 §5.5). */
export function smsEnabled(): boolean {
  return business.smsEnabled === true;
}

export function smsHref(): string | null {
  if (!smsEnabled()) return null;
  const n = (factValue('sms.e164') ?? factValue('phone.e164')) as string | null;
  if (n) return `sms:${n}`;
  return IS_PREVIEW ? 'sms:' : null;
}

/**
 * HVAC is shown when the feature flag is on. In production the build guard additionally
 * requires a CSLB licence, so this can never be true in production without one.
 */
export function hvacEnabled(): boolean {
  return business.features.hvac && (IS_PREVIEW || hasFact('licenses.cslb'));
}

export { business, IS_PREVIEW };
