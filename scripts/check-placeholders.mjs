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
import { scanClaims, strings, plainOf } from './lib/claims.mjs';

assertDist();
const mode = buildMode();
const strict = process.argv.includes('--strict') || mode === 'production';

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

let fail = 0;
let placeholderHits = 0;
const reviewHits = [];
const banned = (where, text) => {
  const { fails, reviews } = scanClaims(where, text);
  for (const f of fails) console.error(`✖ ${f}`);
  fail += fails.length;
  reviewHits.push(...reviews);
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

// Source content: every display string in src/content/site/*.json and src/content/pages/**/*.json
// (keys starting with "_" are editor notes; tokens are stripped).
let apostrophes = 0;
const contentFiles = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? contentFiles(path.join(dir, e.name)) : e.name.endsWith('.json') ? [path.join(dir, e.name)] : [],
      )
    : [];
for (const f of [...contentFiles(path.resolve('src/content/site')), ...contentFiles(path.resolve('src/content/pages'))]) {
  const rel = path.relative(path.resolve('src/content'), f);
  for (const [at, s] of strings(JSON.parse(fs.readFileSync(f, 'utf8')), '')) {
    const plain = plainOf(s);
    banned(`${rel} ${at}`, plain);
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
