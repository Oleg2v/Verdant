#!/usr/bin/env node
// Second line of defence for unknown business facts (doc 07 §11.3).
// - Production build: FAIL if any page still contains a fact placeholder, a .fact-slot, or a
//   banned unverifiable claim. Preview build: report only (placeholders are expected there).
// - Always FAIL on invented-claim phrases that must never ship ("same-day", "24/7").
// Usage: node scripts/check-placeholders.mjs [--strict]   (--strict = fail on placeholders in preview too)
import fs from 'node:fs';
import { assertDist, buildMode, htmlPages, visibleText, walk, DIST } from './lib/dist.mjs';

assertDist();
const mode = buildMode();
const strict = process.argv.includes('--strict') || mode === 'production';

const PLACEHOLDER_PATTERNS = [
  [/class="[^"]*\bfact-slot\b/g, '.fact-slot element'],
  [/\bdata-fact="/g, 'data-fact slot'],
  [/\[(?:CLIENT FACT|PLACEHOLDER)[^\]]*\]/gi, '[CLIENT FACT]/[PLACEHOLDER] token'],
  [/\[[A-Z][A-Z0-9 #&/.-]{1,30}\](?!\()/g, 'bracketed fact token'],
  [/lorem ipsum/gi, 'lorem ipsum'],
  [/\bexample\.(com|org)\b/gi, 'example.com'],
  [/\(000\)|555-01\d\d/g, 'fake phone number'],
];
// Never allowed, in any mode: claims the owner has not made (task brief + doc 05 §5.1/§5.7).
const BANNED = [
  [/\bsame[- ]day\b/gi, '"same-day"'],
  [/\b24\s*\/\s*7\b|\b24-7\b|\b24 hours a day\b/gi, '"24/7"'],
];
// Allowed only when true and documented; reported for human review, never auto-failed (negations are legit).
const REVIEW = [[/\b(certified|authori[sz]ed|factory[- ]trained|factory[- ]authori[sz]ed)\b/gi, 'certified/authorized/factory']];

let fail = 0;
let placeholderHits = 0;
const reviewHits = [];
for (const { file, route } of htmlPages()) {
  const html = fs.readFileSync(file, 'utf8');
  const text = visibleText(html);
  for (const [re, label] of PLACEHOLDER_PATTERNS) {
    const n = (label.includes('slot') ? html : text).match(re)?.length ?? 0;
    if (!n) continue;
    placeholderHits += n;
    if (strict) {
      console.error(`✖ ${route}: ${n}× ${label}`);
      fail++;
    }
  }
  for (const [re, label] of BANNED) {
    const m = text.match(re);
    if (m) {
      console.error(`✖ ${route}: banned claim ${label}: "${m[0]}"`);
      fail++;
    }
  }
  for (const [re, label] of REVIEW) {
    for (const m of text.matchAll(re)) {
      const i = m.index ?? 0;
      reviewHits.push(`${route}: ${label}: "…${text.slice(Math.max(0, i - 50), i + 40)}…"`);
    }
  }
}
// Non-HTML text outputs must never carry placeholders either.
for (const f of walk().filter((f) => /\.(txt|xml|json|webmanifest)$/.test(f))) {
  const s = fs.readFileSync(f, 'utf8');
  if (/\[(?:CLIENT FACT|PLACEHOLDER)|\[[A-Z][A-Z0-9 #&/.-]{1,30}\](?!\()/.test(s)) {
    console.error(`✖ ${f.slice(DIST.length)}: placeholder token`);
    fail++;
  }
}

if (reviewHits.length) {
  console.warn(`! ${reviewHits.length} phrase(s) need a human check (only true, documented claims may ship):`);
  for (const r of reviewHits.slice(0, 20)) console.warn(`  ${r}`);
}
console.log(
  `check-placeholders: mode=${mode}, ${placeholderHits} placeholder slot(s) ${strict ? '(must be 0)' : '(expected in preview)'}, ${fail} failure(s)`,
);
process.exit(fail ? 1 : 0);
