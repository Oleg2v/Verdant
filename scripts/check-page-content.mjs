#!/usr/bin/env node
// Validate page content JSON (docs/PAGE-CONTENT-CONTRACT.md) without building the site.
// Checks: structure, lengths, tokens, internal links, symptom/part ids, banned claims, word counts,
// FAQ / title / H1 uniqueness and doorway similarity (5-gram Jaccard per family, names masked).
// Usage: node scripts/check-page-content.mjs [files...]   (no args = every file in src/content/pages)
//        --quiet   only errors and the summary
import fs from 'node:fs';
import path from 'node:path';
import { scanClaims, strings, plainOf } from './lib/claims.mjs';
import { KNOWN_IN_PRODUCTION } from '../src/lib/facts-guard.mjs';

const ROOT = path.resolve('src/content/pages');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const quiet = process.argv.includes('--quiet');
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const walk = (d) =>
  fs.existsSync(d)
    ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.json') ? [path.join(d, e.name)] : [],
      )
    : [];

// ------------------------------------------------------------------ reference data
const factsSrc = fs.readFileSync('src/lib/facts.ts', 'utf8');
const labels = factsSrc.slice(factsSrc.indexOf('FACT_LABELS = {'), factsSrc.indexOf('} as const'));
const FACT_KEYS = new Set([...labels.matchAll(/^\s*'?([A-Za-z0-9.]+)'?\s*:/gm)].map((m) => m[1]));
const taxSrc = fs.readFileSync('src/lib/taxonomy.ts', 'utf8');
const partsSrc = taxSrc.slice(taxSrc.indexOf('MACHINE_PARTS = {'));
const PARTS = {};
for (const m of partsSrc.slice(0, partsSrc.indexOf('} as const') > 0 ? partsSrc.indexOf('} as const') : 4000).matchAll(/'?([a-z-]+)'?\s*:\s*\[([^\]]*)\]/g))
  PARTS[m[1]] = new Set([...m[2].matchAll(/'([a-z0-9-]+)'/g)].map((x) => x[1]));
const MACHINES = new Set(Object.keys(PARTS));
const symptoms = read('src/content/site/symptoms.json');
const SYMPTOMS = new Map(symptoms.map((s) => [s.id, s]));
const site = (n) => read(`src/content/site/${n}.json`);
const services = site('services');
const brands = site('brands');
const areas = site('areas');
const homeFaqs = site('faqs');

const FAMILY_IDS = {
  service: ['refrigerator-repair', 'ice-maker-repair', 'washer-repair', 'dryer-repair', 'dishwasher-repair', 'oven-repair', 'stove-cooktop-repair', 'luxury-appliance-repair', 'ac-repair', 'furnace-repair'],
  brand: ['sub-zero', 'wolf', 'viking', 'thermador', 'miele', 'dacor', 'monogram', 'fisher-paykel', 'bosch', 'samsung', 'lg', 'whirlpool', 'ge'],
  area: ['la-jolla', 'del-mar', 'rancho-santa-fe', 'encinitas', 'carlsbad', 'carmel-valley', 'rancho-bernardo', 'rancho-penasquitos', 'poway', 'san-marcos'],
  guide: ['san-diego-hard-water-appliances', 'repair-or-replace-appliance', 'appliance-lifespan'],
  cost: ['appliance-repair-cost'],
  hub: ['services', 'brands', 'service-areas', 'guides'],
  page: ['faq', 'reviews', 'about', 'contact', 'thanks'],
  legal: ['privacy', 'terms', 'accessibility'],
};
const FOLDER = { service: 'services', brand: 'brands', area: 'areas', guide: 'guides', cost: 'misc', hub: 'hubs', page: 'misc', legal: 'legal' };
const routeOf = (family, id) =>
  family === 'brand' ? `/brands/${id}/` : family === 'area' ? `/service-areas/${id}/` : family === 'guide' ? `/guides/${id}/` : `/${id}/`;
const ROUTES = new Set(['/', '/book/']);
for (const [fam, ids] of Object.entries(FAMILY_IDS)) for (const id of ids) ROUTES.add(routeOf(fam, id));
const SERVICE_SLUGS = new Map(); // route -> Set(symptom slugs) for anchor checks
for (const s of symptoms) {
  const r = `/${s.service}/`;
  if (!SERVICE_SLUGS.has(r)) SERVICE_SLUGS.set(r, new Set());
  SERVICE_SLUGS.get(r).add(s.slug);
}

const WORDS = {
  service: [1400, 2000], brand: [1200, 2000], brandLuxury: [1500, 2200], area: [900, 1400], guide: [1500, 3500],
  cost: [2000, 3500], hub: [300, 700], faq: [1500, 2500], about: [600, 1000], contact: [250, 400],
};
const LUXURY = new Set(brands.filter((b) => b.tier === 'luxury').map((b) => b.id));
const BLOCKS = {
  p: ['text'], h3: ['text'], list: ['items'], table: ['caption', 'head', 'rows'], callout: ['tone', 'title'],
  symptoms: ['machine', 'items'], diagram: ['machine', 'caption'], types: ['items'], codes: ['brand', 'appliance', 'rows', 'source'],
  steps: ['items'], stats: ['items'], links: ['kind', 'ids'], jobs: [], reviews: [], shared: ['block'], cta: ['text', 'source'],
  zips: [], map: [], legal: ['text'],
};
const BRAND_TOKENS = new Set(['brand.name', 'brand.short', 'serviceRegion.short', 'serviceRegion.long']);

// Names masked before similarity (places, sub-areas, brands, machines).
const MASK = [
  ...areas.map((a) => a.name),
  ...brands.map((b) => b.name),
  ...services.flatMap((s) => [s.name, s.navLabel].filter(Boolean)),
  'refrigerator', 'fridge', 'freezer', 'ice maker', 'washer', 'washing machine', 'dryer', 'dishwasher', 'oven', 'range',
  'stove', 'cooktop', 'air conditioner', 'furnace', 'Fisher & Paykel', 'Sub-Zero', 'GE Profile', 'Café', 'Cafe',
]
  .filter(Boolean)
  .sort((a, b) => b.length - a.length)
  .map((n) => new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?\\b`, 'gi'));

// ------------------------------------------------------------------ helpers
const errors = [];
const warns = [];
const err = (f, m) => errors.push(`✖ ${f}: ${m}`);
const warn = (f, m) => warns.push(`! ${f}: ${m}`);
const titleLen = (t) => t.replace(/\{\{?brand\.short\}?\}/g, 'x'.repeat(20)).replace(/\{\{brand\.name\}\}/g, 'x'.repeat(34)).length;
const visible = (s) =>
  plainOf(s)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
const wc = (s) => (visible(s).match(/[A-Za-z0-9][A-Za-z0-9’'.,%°/-]*/g) || []).length;
const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function textOf(page) {
  const out = [page.h1 || '', page.lead || ''];
  for (const s of page.sections || []) {
    out.push(s.h2 || '', s.intro || '');
    for (const b of s.blocks || []) {
      if (b.type === 'shared' || b.type === 'jobs' || b.type === 'reviews' || b.type === 'zips' || b.type === 'map' || b.type === 'links') continue;
      for (const [k, v] of strings(b, '')) if (!/(^|\.)(source|tone|kind|machine|brand|appliance|area|symptom|block|type)(\[|$)/.test(k)) out.push(v);
      if (b.type === 'symptoms') for (const it of b.items || []) { const s2 = SYMPTOMS.get(it.symptom); if (s2) out.push(s2.title, s2.summary, ...(s2.causes || []).map((c) => c.why || '')); }
    }
  }
  for (const q of page.faq || []) out.push(q.q || '', q.a || '');
  return out.filter(Boolean);
}

function checkTokens(f, at, s) {
  for (const m of s.matchAll(/\{\{([^}]*)\}\}/g)) {
    const t = m[1];
    const [kind, rest] = t.includes(':') ? [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1)] : [t, ''];
    if (!rest) { if (!BRAND_TOKENS.has(kind)) err(f, `${at}: unknown token {{${t}}}`); continue; }
    const key = rest.split('|')[0];
    if (kind === 'fact' || kind === 'if') { if (!FACT_KEYS.has(key)) err(f, `${at}: unknown fact key "${key}"`); }
    else if (kind === 'claim') { if (!key.startsWith('policies.') || !FACT_KEYS.has(key)) err(f, `${at}: claim key must be a policies.* fact ("${key}")`); }
    else if (kind !== 'run') err(f, `${at}: unknown token kind {{${t}}}`);
  }
  if (/\{\{[^}]*$/.test(s) || /\[[A-Z][A-Z0-9 #&/.-]{1,30}\](?!\()/.test(plainOf(s))) err(f, `${at}: unclosed token or literal [PLACEHOLDER] text`);
  for (const m of s.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    const [, label, href] = m;
    if (/^https?:\/\//.test(href)) continue;
    const [p, hash] = href.split('#');
    if (!ROUTES.has(p)) err(f, `${at}: link to unknown route ${href}`);
    else if (hash && SERVICE_SLUGS.has(p) && !SERVICE_SLUGS.get(p).has(hash) && !/^[a-z0-9-]+$/.test(hash)) err(f, `${at}: bad anchor ${href}`);
    if (/^(click here|here|this|read more|learn more|more)$/i.test(label.trim())) err(f, `${at}: non-descriptive anchor "${label}"`);
  }
}

/**
 * Production gate: a {{fact:}}, {{if:}} or {{claim:}} token whose key can be null in production crashes the
 * build (MissingFactError) unless an enclosing object hides it first. Covered keys: the facts the build
 * guard requires (src/lib/facts-guard.mjs) plus any key in an enclosing `requires.facts` / `requires.claims`,
 * a FAQ item's `facts`, or (licenses.cslb) a `requires.feature: "hvac"` gate.
 */
const KNOWN = new Set(KNOWN_IN_PRODUCTION);
function checkGates(f, page) {
  const visit = (v, at, gated) => {
    if (typeof v === 'string') {
      for (const m of v.matchAll(/\{\{(fact|if|claim):([A-Za-z0-9.]+)/g))
        if (!KNOWN.has(m[2]) && !gated.has(m[2]))
          err(f, `${at || 'page'}: {{${m[1]}:${m[2]}}} can be null in production and would crash the build. Add "requires": { "facts": ["${m[2]}"] } to this block, item or section (or ask TEMPLATES to make it a required fact)`);
      return;
    }
    if (Array.isArray(v)) return v.forEach((x, i) => visit(x, `${at}[${i}]`, gated));
    if (!v || typeof v !== 'object') return;
    const g = new Set(gated);
    for (const k of [...(v.requires?.facts ?? []), ...(v.requires?.claims ?? []), ...(Array.isArray(v.facts) ? v.facts : [])]) g.add(k);
    if (v.requires?.feature === 'hvac') g.add('licenses.cslb');
    for (const [k, x] of Object.entries(v)) if (!k.startsWith('_') && k !== 'requires' && k !== 'facts') visit(x, at ? `${at}.${k}` : k, g);
  };
  visit(page, '', new Set());
}

// ------------------------------------------------------------------ per file
const files = (args.length ? args.map((a) => path.resolve(a)) : walk(ROOT)).sort();
const pages = [];
for (const file of files) {
  const f = path.relative(process.cwd(), file);
  let page;
  try { page = read(file); } catch (e) { err(f, `invalid JSON: ${e.message}`); continue; }
  const fam = page.family;
  if (!FAMILY_IDS[fam]) { err(f, `family "${fam}" unknown`); continue; }
  if (page.id !== path.basename(file, '.json')) err(f, `id "${page.id}" must equal the file name`);
  if (!FAMILY_IDS[fam].includes(page.id)) warn(f, `id "${page.id}" is not in the v1 list for ${fam}`);
  if (path.basename(path.dirname(file)) !== FOLDER[fam]) err(f, `a ${fam} page belongs in src/content/pages/${FOLDER[fam]}/`);
  if (!['published', 'review', 'draft'].includes(page.status)) err(f, 'status must be published | review | draft');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(page.updatedAt || '')) err(f, 'updatedAt must be YYYY-MM-DD');
  // Template extensions (contract §5): publishedAt, spec cards, faq group.
  if (page.publishedAt !== undefined) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(page.publishedAt)) err(f, 'publishedAt must be YYYY-MM-DD');
    else if (page.updatedAt && page.publishedAt > page.updatedAt) err(f, 'publishedAt is after updatedAt');
  }
  if (page.spec !== undefined) {
    if (fam !== 'area') warn(f, 'spec cards render on area pages only');
    if (!Array.isArray(page.spec) || !page.spec.length) err(f, 'spec must be a non-empty array of { value, label, text?, source? }');
    else {
      if (page.spec.length > 4) warn(f, `spec has ${page.spec.length} cards (the hero sheet is laid out for 2-4)`);
      page.spec.forEach((c, i) => {
        if (c?.value === undefined || c.value === null || c.value === '' || !c?.label) err(f, `spec[${i}]: value and label required`);
        if (c?.source !== undefined && !Array.isArray(c.source)) err(f, `spec[${i}]: source must be an array of { label, url, year }`);
      });
    }
  }
  for (const [i, q] of (page.faq || []).entries()) if (q.group !== undefined && (typeof q.group !== 'string' || !q.group.trim())) err(f, `faq[${i}].group must be a non-empty string`);
  const t = page.seo?.title || '', d = page.seo?.description || '';
  if (!t) err(f, 'seo.title missing'); else if (titleLen(t) > 60) err(f, `seo.title ${titleLen(t)} chars (max 60): ${t}`);
  if (!d) err(f, 'seo.description missing'); else if (titleLen(d) > 155) err(f, `seo.description ${titleLen(d)} chars (max 155)`);
  if (!page.h1) err(f, 'h1 missing');
  if (['service', 'brand', 'area', 'guide', 'cost'].includes(fam)) {
    if (!page.primaryKeyword) err(f, 'primaryKeyword missing');
    else {
      const hay = `${t} ${page.h1}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-‐–—]/g, ' ');
      // Question-style keywords: skip stop words; a plural keyword word matches its singular in the title/H1.
      const STOP = ['near', 'the', 'and', 'for', 'does', 'have', 'how', 'what', 'are', 'can', 'you', 'your', 'with'];
      const miss = page.primaryKeyword
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/\s+/)
        .filter((w) => w.length > 2 && !STOP.includes(w) && !hay.includes(w) && !(w.endsWith('s') && hay.includes(w.slice(0, -1))));
      if (miss.length) warn(f, `primary keyword words not in title/H1: ${miss.join(', ')}`);
    }
  }
  if (!page.lead) warn(f, 'lead missing (answer-first sentence under the H1)');
  if (!Array.isArray(page.sections) || !page.sections.length) err(f, 'sections missing');
  if (page.hero?.machine && !MACHINES.has(page.hero.machine)) err(f, `hero.machine "${page.hero.machine}" unknown`);
  for (const p of page.hero?.highlight || []) if (!PARTS[page.hero.machine]?.has(p)) err(f, `hero.highlight part "${p}" not in MACHINE_PARTS.${page.hero.machine}`);
  if (['ac-repair', 'furnace-repair'].includes(page.id) && page.requires?.feature !== 'hvac') err(f, 'HVAC page needs "requires": { "feature": "hvac" }');

  const sectionIds = new Set();
  const anchors = new Set();
  (page.sections || []).forEach((s, i) => {
    const at = `sections[${i}]`;
    if (!s.id || !kebab.test(s.id)) err(f, `${at}.id must be kebab-case`);
    else if (sectionIds.has(s.id)) err(f, `${at}.id "${s.id}" duplicated`);
    sectionIds.add(s.id);
    if (!s.h2) err(f, `${at}.h2 missing`);
    if (s.surface && !['paper', 'paper-2', 'ink'].includes(s.surface)) err(f, `${at}.surface invalid`);
    (s.blocks || []).forEach((b, j) => {
      const bat = `${at}.blocks[${j}] (${b.type})`;
      const need = BLOCKS[b.type];
      if (!need) { err(f, `${bat}: unknown block type`); return; }
      for (const k of need) if (b[k] === undefined || b[k] === null || b[k] === '') err(f, `${bat}: "${k}" required`);
      if (b.type === 'h3' && b.id) { if (anchors.has(b.id) || sectionIds.has(b.id)) err(f, `${bat}: anchor "${b.id}" duplicated`); anchors.add(b.id); }
      if (b.type === 'table') {
        const n = b.head?.length;
        (b.rows || []).forEach((r, k) => { if (r.length !== n) err(f, `${bat}: row ${k} has ${r.length} cells, head has ${n}`); });
      }
      if (b.type === 'callout' && !['safety', 'stop', 'note'].includes(b.tone)) err(f, `${bat}: tone must be safety | stop | note`);
      if (['symptoms', 'diagram'].includes(b.type) && !MACHINES.has(b.machine)) err(f, `${bat}: machine "${b.machine}" unknown`);
      if (b.type === 'diagram') for (const p of b.highlight || []) if (!PARTS[b.machine]?.has(p)) err(f, `${bat}: part "${p}" not in MACHINE_PARTS.${b.machine}`);
      if (b.type === 'symptoms')
        for (const it of b.items || []) {
          const sy = SYMPTOMS.get(it.symptom);
          if (!sy) err(f, `${bat}: symptom id "${it.symptom}" not in symptoms.json`);
          else {
            if (anchors.has(sy.slug)) err(f, `${bat}: symptom anchor "${sy.slug}" duplicated`);
            anchors.add(sy.slug);
            if (page.family === 'service' && sy.service !== page.id) warn(f, `${bat}: symptom "${it.symptom}" belongs to /${sy.service}/ (its Diagnose anchor points there)`);
          }
        }
      if (b.type === 'links') {
        const pool = { services: new Set(services.map((x) => x.id)), brands: new Set(brands.map((x) => x.id)), areas: new Set(areas.map((x) => x.id)), guides: new Set(FAMILY_IDS.guide) }[b.kind];
        if (!pool) err(f, `${bat}: kind must be services | brands | areas | guides`);
        else for (const id of b.ids || []) if (!pool.has(id)) err(f, `${bat}: ${b.kind} id "${id}" unknown`);
      }
      if (b.type === 'shared' && !['process', 'pricing', 'warranty'].includes(b.block)) err(f, `${bat}: block must be process | pricing | warranty`);
      if (b.type === 'codes') for (const r of b.rows || []) for (const k of ['code', 'meaning', 'check', 'part']) if (!r[k]) err(f, `${bat}: row ${r.code || '?'} missing ${k}`);
      if (b.type === 'codes' && b.caption !== undefined && typeof b.caption !== 'string') err(f, `${bat}: caption must be a string`);
      if (b.type === 'cta' && b.label !== undefined && (typeof b.label !== 'string' || !b.label.trim())) err(f, `${bat}: label must be a non-empty string`);
      // cta.source is the booking source id (a string); everywhere else source is a citation array.
      if (b.type !== 'cta' && b.source && !Array.isArray(b.source)) err(f, `${bat}: source must be an array of { label, url, year }`);
    });
  });
  for (const s of [...(page.sources || []), ...(Array.isArray(page.spec) ? page.spec.flatMap((c) => (Array.isArray(c?.source) ? c.source : [])) : []), ...(page.sections || []).flatMap((s) => (s.blocks || []).flatMap((b) => [...(Array.isArray(b.source) ? b.source : []), ...((b.items || []).flatMap?.((x) => (x && Array.isArray(x.source) ? x.source : [])) || [])]))])
    if (!s?.label || !/^https?:\/\//.test(s?.url || '')) err(f, `source needs label + absolute url: ${JSON.stringify(s)}`);

  // tokens, links, claims, apostrophes over every display string
  let straight = 0;
  for (const [at, s] of strings(page, '')) {
    if (/(^|\.)url$/.test(at)) continue;
    checkTokens(f, at, s);
    const { fails, reviews } = scanClaims(`${f} ${at}`, visible(s));
    for (const x of fails) errors.push(`✖ ${x}`);
    if (!quiet) for (const x of reviews) warns.push(`? ${x}`);
    if (/[A-Za-z]'[A-Za-z]/.test(plainOf(s))) straight++;
  }
  if (straight) warn(f, `${straight} string(s) with a straight apostrophe (use ’)`);
  checkGates(f, page);

  // words
  const text = textOf(page);
  const words = text.reduce((n, s) => n + wc(s), 0);
  const key = fam === 'brand' && LUXURY.has(page.id) ? 'brandLuxury' : fam === 'page' ? page.id : fam === 'legal' ? null : fam;
  const range = key && WORDS[key];
  if (range && page.status !== 'draft') {
    if (words < range[0]) err(f, `${words} words (min ${range[0]})`);
    else if (words > range[1]) warn(f, `${words} words (max ${range[1]})`);
  }
  pages.push({ f, page, words, text });
}

// ------------------------------------------------------------------ cross-page
const seen = (label, get) => {
  const m = new Map();
  for (const p of pages) for (const v of [get(p.page)].flat().filter(Boolean)) {
    const k = v.toLowerCase().replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim();
    if (m.has(k) && m.get(k) !== p.f) err(p.f, `${label} duplicated with ${m.get(k)}: "${v}"`);
    else m.set(k, p.f);
  }
  return m;
};
seen('seo.title', (p) => p.seo?.title);
seen('seo.description', (p) => p.seo?.description);
seen('h1', (p) => p.h1);
const faqPool = seen('FAQ question', (p) => (p.faq || []).map((q) => q.q));
const homeQs = new Set(homeFaqs.map((q) => (q.question || q.q || '').toLowerCase().replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim()));
for (const p of pages) for (const q of p.page.faq || []) {
  const k = q.q.toLowerCase().replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim();
  if (homeQs.has(k)) err(p.f, `FAQ question also on the home page (faqs.json): "${q.q}"`);
}
void faqPool;

// doorway similarity per family (5-gram shingles, names masked)
const shingles = (texts) => {
  let s = visible(texts.join(' ')).toLowerCase();
  for (const re of MASK) s = s.replace(re, ' x ');
  const w = s.replace(/[^a-z0-9’' ]+/g, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(' '));
  return set;
};
const sims = [];
for (const fam of ['service', 'brand', 'area', 'guide']) {
  const group = pages.filter((p) => p.page.family === fam);
  const sh = group.map((p) => shingles(p.text));
  for (let i = 0; i < group.length; i++)
    for (let j = i + 1; j < group.length; j++) {
      const a = sh[i], b = sh[j];
      let inter = 0;
      for (const x of a) if (b.has(x)) inter++;
      const jac = inter / (a.size + b.size - inter || 1);
      sims.push([fam, group[i].page.id, group[j].page.id, jac]);
      if (jac > 0.3) err(group[i].f, `doorway similarity ${jac.toFixed(2)} with ${group[j].page.id} (max 0.30)`);
      else if (jac > 0.2) warn(group[i].f, `similarity ${jac.toFixed(2)} with ${group[j].page.id} (target < 0.20)`);
    }
}

if (!args.length)
  for (const [fam, ids] of Object.entries(FAMILY_IDS))
    for (const id of ids) if (!pages.some((p) => p.page.family === fam && p.page.id === id)) warns.push(`! missing page: ${fam}/${id} (${routeOf(fam, id)})`);

// ------------------------------------------------------------------ report
for (const w of warns) if (!quiet || w.startsWith('!')) console.warn(w);
for (const e of errors) console.error(e);
console.log('\n| file | family | status | words |\n|---|---|---|---|');
for (const p of pages) console.log(`| ${p.f.replace('src/content/pages/', '')} | ${p.page.family} | ${p.page.status} | ${p.words} |`);
const top = sims.sort((a, b) => b[3] - a[3]).slice(0, 5);
if (top.length) console.log(`\nhighest similarity: ${top.map(([f, a, b, j]) => `${f} ${a}~${b} ${j.toFixed(2)}`).join(' · ')}`);
console.log(`\ncheck-page-content: ${pages.length} file(s), ${errors.length} error(s), ${warns.filter((w) => w.startsWith('!')).length} warning(s)`);
process.exit(errors.length ? 1 : 0);
