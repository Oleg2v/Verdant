/**
 * Production gate for business facts. Plain JS so astro.config.mjs (Node, no TS) can import it.
 * Used at `astro build` start (production only) and mirrored by src/lib/facts.ts at render time.
 *
 * A production build must not start while any fact below is null (doc 07 §11.3; BHGS 16 CCR §2751(a)
 * requires firm name, address and phone in advertising; the footer shows them on every page).
 * Other facts (warranty, rating, response time, ...) are enforced lazily: fact() throws in production the
 * moment a template renders a missing one.
 */
export const REQUIRED_PRODUCTION_FACTS = [
  'brand.legalName',
  'phone.display',
  'phone.e164',
  'address.street',
  'address.locality',
  'address.postalCode',
  'licenses.bhgs',
  'hours',
  // The advertised name must match the BHGS certificate / CSLB licence / A2P brand (16 CCR §2751(a)(1)).
  'brand.confirmed',
  // The diagnostic fee: the home pricing card and every page's status line are built on it, so a production
  // build can never succeed without it; failing here gives the clear message instead of a render crash.
  'pricing.diagnosticFee',
  // Boolean pricing policy, used as {{if:}} in page copy (cost page, home pricing card).
  'pricing.feeCreditedToRepair',
  // Owner-attested policy claims the home page and the v1 pages make (true = claim renders, false = dropped
  // or swapped). Every {{claim:}} key in page copy must be listed here or gated by `requires`
  // (scripts/check-page-content.mjs enforces it).
  'policies.noTripOrOtherFees',
  'policies.declineFeeOnly',
  'policies.repairOnly',
  'policies.brandsConfirmed',
  'policies.driveTimeRouting',
  'policies.returnsReplacedParts',
  'policies.inHomeOnly',
  'policies.noSecondVisitFee',
];

/**
 * Facts that are always known in a production build: the required list plus values derived only from
 * required facts. Page copy may use these tokens without a `requires` gate.
 */
export const KNOWN_IN_PRODUCTION = [...REQUIRED_PRODUCTION_FACTS, 'address.full'];

/** Words that advertise HVAC work (B&P §7027.1: needs a CSLB C-20 licence). */
export const HVAC_WORDS = /\b(HVAC|heating|furnaces?|air[- ]?condition(ing|er|ers)?|A\/?C)\b/i;

export function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

export function isMissing(v) {
  return v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
}

/** @returns {string[]} human-readable problems; empty = ready for production */
export function productionProblems(business) {
  const problems = REQUIRED_PRODUCTION_FACTS.filter((k) => isMissing(getPath(business, k))).map(
    (k) => `business.json: "${k}" is null (required client fact)`,
  );
  if (business?.features?.hvac && isMissing(business?.licenses?.cslb)) {
    problems.push(
      'business.json: features.hvac is true but licenses.cslb is null. HVAC may not be advertised without a CSLB C-20 licence (B&P §7030.5, doc 05 §5.2). Set features.hvac=false or add the licence.',
    );
  }
  const cslb = !isMissing(business?.licenses?.cslb);
  const advertised = business?.features?.hvac && cslb ? business?.brand?.name : business?.brand?.nameApplianceOnly;
  if (!cslb && HVAC_WORDS.test(String(advertised ?? ''))) {
    problems.push(`business.json: the advertised brand name "${advertised}" names HVAC work without a CSLB C-20 licence (B&P §7027.1).`);
  }
  if (business?.policies?.brandsConfirmed === false) {
    problems.push(
      'business.json: policies.brandsConfirmed is false. Edit brands.json (status) and the FAQ to the brands actually serviced, then set it to true.',
    );
  }
  if (business?.brand?.confirmed === false) {
    problems.push(
      'business.json: brand.confirmed is false. The advertised name must match the BHGS certificate, CSLB licence and A2P brand.',
    );
  }
  const w = business?.warranty ?? {};
  if (!isMissing(w.summary)) {
    problems.push(
      'business.json: warranty.summary is free text. Use warranty.partsDays + laborDays (+ exclusions); the guarantor is brand.legalName (16 CCR §2751(b)).',
    );
  }
  if (isMissing(w.partsDays) !== isMissing(w.laborDays)) {
    problems.push('business.json: set both warranty.partsDays and warranty.laborDays, or neither (16 CCR §2751(b) needs the full term).');
  }
  if (business?.smsEnabled === true && isMissing(business?.sms?.maxPerRequest)) {
    problems.push('business.json: smsEnabled is true but sms.maxPerRequest is null (A2P consent text needs the message frequency).');
  }
  if (business?.smsEnabled === true && isMissing(business?.sms?.e164) && isMissing(business?.phone?.e164)) {
    problems.push('business.json: smsEnabled is true but no sms.e164 / phone.e164 number exists.');
  }
  return problems;
}

export function assertProductionReady(business) {
  const problems = productionProblems(business);
  if (problems.length) {
    throw new Error(
      `Production build blocked: ${problems.length} client fact problem(s).\n  - ${problems.join('\n  - ')}\n` +
        'Build a preview instead: PUBLIC_PREVIEW=1 astro build (npm run build:preview).',
    );
  }
}
