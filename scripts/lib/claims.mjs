// Claim rules shared by check-placeholders (built pages + content JSON) and check-page-content (page JSON).
// Never allowed, in any mode (task brief, doc 05 §5.1/§5.7, 16 CCR §2751(e)(f)(g), B&P §7027.1).
import fs from 'node:fs';
import path from 'node:path';

const business = JSON.parse(fs.readFileSync(path.resolve('src/content/site/business.json'), 'utf8'));
/** Context-aware exemptions: return true when the match is fine. */
export const near = (s, i, re, span = 40) => re.test(s.slice(Math.max(0, i - span), i + span));
export const BANNED = [
  [/\bsame[- ]day\b/gi, '"same-day"'],
  [/\b24\s*\/\s*7\b|\b24-7\b/gi, '"24/7"'],
  [/\b(24|twenty[- ]four)[- ]hours?\b/gi, '"24 hours"'],
  [/\baround[- ]the[- ]clock\b|\bday (and|&) night\b/gi, '"around the clock" / "day and night"'],
  [/\bbonded\b/gi, '"bonded"'],
  [/\bfactory[- ](trained|specialists?|authori[sz]ed|certified)\b/gi, '"factory trained/authorized"'],
  [/\b(100%\s*)?guarantee(d|s)?\b/gi, '"guarantee"'],
  [/\bbest\b(?! (to|if|way to|left|practice))|#1\b|\bnumber one\b/gi, '"best" / "#1"'],
  [/\blicensed\b/gi, '"licensed"', (s, i) => near(s, i, /CSLB|BHGS|C-20|contractor/i, 60)],
  [/\binsured\b/gi, '"insured"', () => business.insured === true],
  [
    /\bfree\b(?! of\b)(?!-)/gi,
    '"free" without its condition',
    (s, i) => near(s, i, /\bfree (of|from)\b|toll[- ]free|hands[- ]free|frost[- ]free|feel free|lint[- ]free/i, 12),
  ],
];
// Allowed only when true and documented; reported for human review, never auto-failed (negations are legit).
export const REVIEW = [
  [/\b(certified|authori[sz]ed)\b/gi, 'certified/authorized'],
  [/\bemergency\b/gi, 'emergency'],
  [/\bexperts?\b/gi, 'expert (outside the brand name)', (s, i) => near(s, i, /Repair Experts/, 20)],
];


/** Run BANNED (fail) and REVIEW (human check) rules over one text. Returns { fails: string[], reviews: string[] }. */
export function scanClaims(where, text) {
  const fails = [];
  const reviews = [];
  for (const [re, label, ok] of BANNED) {
    for (const m of text.matchAll(re)) {
      const i = m.index ?? 0;
      if (ok?.(text, i)) continue;
      fails.push(`${where}: banned claim ${label}: "…${text.slice(Math.max(0, i - 40), i + 30).replace(/\s+/g, ' ')}…"`);
    }
  }
  for (const [re, label, ok] of REVIEW) {
    for (const m of text.matchAll(re)) {
      const i = m.index ?? 0;
      if (ok?.(text, i)) continue;
      reviews.push(`${where}: ${label}: "…${text.slice(Math.max(0, i - 50), i + 40).replace(/\s+/g, ' ')}…"`);
    }
  }
  return { fails, reviews };
}

/** Display strings of a content object (keys starting with "_" are editor notes; ids, urls, enums skipped). */
export const SKIP_KEYS = /^(_|id$|slug$|href$|url$|sourceUrl$|icon$|machine$|part$|kind$|status$|temp$|updatedAt$|e164$|domain$|ref$)/;
export const strings = (v, at, out = []) => {
  if (typeof v === 'string') out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.test(k)) strings(x, at ? `${at}.${k}` : k, out);
  return out;
};
/** Strip copy tokens: {{claim:k|TEXT}} only renders when attested, other tokens are facts or slots. */
export const plainOf = (s) => s.replace(/\{\{claim:[^|}]+\|[^}]*\}\}/g, ' ').replace(/\{\{[^}]*\}\}/g, ' ');
