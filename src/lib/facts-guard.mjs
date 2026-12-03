/**
 * Production gate for business facts. Plain JS so astro.config.mjs (Node, no TS) can import it.
 * Used at `astro build` start (production only) and mirrored by src/lib/facts.ts at render time.
 *
 * A production build must not start while any fact below is null (doc 07 §11.3; BHGS 16 CCR §2751(a)
 * requires firm name, address and phone in advertising; the footer shows them on every page).
 * Other facts (fee, warranty, rating, ...) are enforced lazily: fact() throws in production the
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
];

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
