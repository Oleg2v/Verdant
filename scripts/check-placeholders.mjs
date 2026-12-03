#!/usr/bin/env node
// Second line of defence for unknown business facts and unattested claims (doc 07 §11.3, doc 05 §5).
// - Production build: FAIL if any page still contains a fact placeholder, a .fact-slot or an
//   unconfirmed {{claim:}} span. Preview build: report only (placeholders are expected there).
// - Always FAIL on claims that must never ship unless the owner has documented them: "same-day",
//   "24/7", "24 hours", "around the clock", "day and night", "bonded", "factory trained/authorized",
//   "guaranteed", "best" / "#1", "licensed" (outside a CSLB/BHGS line), "insured" (unless
//   business.insured is true), "free" (unless "free of …").
// - The same rules run over src/content/site/*.json display strings (keys starting with "_" are notes),
//   so an admin edit fails CI before it reaches a page.
// - Warns on straight apostrophes in content (typographic ’ is the house style).
// Usage: node scripts/check-placeholders.mjs [--strict]   (--strict = fail on placeholders in preview too)
import fs from 'node:fs';
import path from 'node:path';
import { assertDist, buildMode, htmlPages, visibleText, walk, DIST } from './lib/dist.mjs';

assertDist();
const mode = buildMode();
const strict = process.argv.includes('--strict') || mode === 'production';
const business = JSON.parse(fs.readFileSync(path.resolve('src/content/site/business.json'), 'utf8'));

const PLACEHOLDER_PATTERNS = [
  [/class="[^"]*\bfact-slot\b/g, '.fact-slot element', 'html'],
  [/\bdata-fact="/g, 'data-fact slot', 'html'],
  [/class="[^"]*\bclaim\b|\bdata-claim="/g, 'unconfirmed policy claim (.claim)', 'html'],
  [/\[(?:CLIENT FACT|PLACEHOLDER)[^\]]*\]/gi, '[CLIENT FACT]/[PLACEHOLDER] token', 'text'],
  [/\[[A-Z][A-Z0-9 #&/.-]{1,30}\](?!\()/g, 'bracketed fact token', 'text'],
  [/lorem ipsum/gi, 'lorem ipsum', 'text'],
  [/\bexample\.(com|org)\b/gi, 'example.com', 'text'],
  [/\(000\)|555-01\d\d/g, 'fake phone number', 'text'],
];

/** Context-aware exemptions: return true when the match is fine. */
const near = (s, i, re, span = 40) => re.test(s.slice(Math.max(0, i - span), i + span));
// Never allowed, in any mode (task brief, doc 05 §5.1/§5.7, 16 CCR §2751(e)(f)(g), B&P §7027.1).
const BANNED = [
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
const REVIEW = [
  [/\b(certified|authori[sz]ed)\b/gi, 'certified/authorized'],
  [/\bemergency\b/gi, 'emergency'],
  [/\bexperts?\b/gi, 'expert (outside the brand name)', (s, i) => near(s, i, /Repair Experts/, 20)],
];

let fail = 0;
let placeholderHits = 0;
const reviewHits = [];
const banned = (where, text) => {
  for (const [re, label, ok] of BANNED) {
    for (const m of text.matchAll(re)) {
      if (ok?.(text, m.index ?? 0)) continue;
      const i = m.index ?? 0;
      console.error(`✖ ${where}: banned claim ${label}: "…${text.slice(Math.max(0, i - 40), i + 30).replace(/\s+/g, ' ')}…"`);
      fail++;
    }
  }
  for (const [re, label, ok] of REVIEW) {
    for (const m of text.matchAll(re)) {
      if (ok?.(text, m.index ?? 0)) continue;
      const i = m.index ?? 0;
      reviewHits.push(`${where}: ${label}: "…${text.slice(Math.max(0, i - 50), i + 40).replace(/\s+/g, ' ')}…"`);
    }
  }
};

for (const { file, route } of htmlPages()) {
  const html = fs.readFileSync(file, 'utf8');
  const text = visibleText(html);
  for (const [re, label, src] of PLACEHOLDER_PATTERNS) {
    const n = (src === 'html' ? html : text).match(re)?.length ?? 0;
    if (!n) continue;
    placeholderHits += n;
    if (strict) {
      console.error(`✖ ${route}: ${n}× ${label}`);
      fail++;
    }
  }
  banned(route, text);
}
// Non-HTML text outputs must never carry placeholders either.
for (const f of walk().filter((f) => /\.(txt|xml|json|webmanifest)$/.test(f))) {
  const s = fs.readFileSync(f, 'utf8');
  if (/\[(?:CLIENT FACT|PLACEHOLDER)|\[[A-Z][A-Z0-9 #&/.-]{1,30}\](?!\()/.test(s)) {
    console.error(`✖ ${f.slice(DIST.length)}: placeholder token`);
    fail++;
  }
}

// Source content: every display string (keys starting with "_" are editor notes; tokens are stripped).
const CONTENT = path.resolve('src/content/site');
const SKIP_KEYS = /^(_|id$|slug$|href$|url$|sourceUrl$|icon$|machine$|part$|kind$|status$|temp$|updatedAt$|e164$|domain$|ref$)/;
let apostrophes = 0;
const strings = (v, at, out) => {
  if (typeof v === 'string') out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.test(k)) strings(x, at ? `${at}.${k}` : k, out);
  return out;
};
for (const f of fs.readdirSync(CONTENT).filter((f) => f.endsWith('.json'))) {
  for (const [at, s] of strings(JSON.parse(fs.readFileSync(path.join(CONTENT, f), 'utf8')), '', [])) {
    // {{claim:key|TEXT}} only renders TEXT when the owner set the policy to true, so it is attested.
    const plain = s.replace(/\{\{claim:[^|}]+\|[^}]*\}\}/g, ' ').replace(/\{\{[^}]*\}\}/g, ' ');
    banned(`${f} ${at}`, plain);
    if (/[A-Za-z]'[A-Za-z]/.test(plain)) apostrophes++;
  }
}

if (reviewHits.length) {
  console.warn(`! ${reviewHits.length} phrase(s) need a human check (only true, documented claims may ship):`);
  for (const r of reviewHits.slice(0, 20)) console.warn(`  ${r}`);
}
if (apostrophes) console.warn(`! ${apostrophes} content string(s) use a straight apostrophe (house style is ’).`);
console.log(
  `check-placeholders: mode=${mode}, ${placeholderHits} placeholder slot(s) ${strict ? '(must be 0)' : '(expected in preview)'}, ${fail} failure(s)`,
);
process.exit(fail ? 1 : 0);
