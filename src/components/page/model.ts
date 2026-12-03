/**
 * Page view-model: what a page JSON actually renders, after every gate. Shared by the page components,
 * the TOC and the JSON-LD so the three always agree (a FAQ answer is marked up only if it is visible; a
 * TOC entry exists only for a section that renders).
 */
import home from '../../content/site/home.json';
import { allowed, factsKnown, plainText, attrText, type Requires } from '../../lib/copy';
import { getAreas, getBrands, getFaqs, getServices, getSymptoms, type Area, type Brand, type Service, type Symptom } from '../../lib/content';
import { hvacEnabled, IS_PREVIEW } from '../../lib/facts';
import { jobsFor } from '../../lib/jobs';
import { getPages, linker, routeOf, type Block, type BlockOf, type FaqItem, type Page, type Section, type Source } from '../../lib/pages';
import { routes } from '../../lib/site';
import type { MachineId } from '../../lib/taxonomy';

/** What the page is about (family entity), for blocks that read from the collections. */
export interface Ctx {
  family: Page['family'];
  path: string;
  /** Machine of the pinned page drawing (service pages), so a same-machine `diagram` block becomes its legend. */
  pinned?: MachineId | undefined;
  area?: Area | undefined;
  brand?: Brand | undefined;
  service?: Service | undefined;
}

export interface LinkCard {
  id: string;
  name: string;
  text: string;
  href: string | null;
  meta?: string | undefined;
}

export interface Data {
  services: Service[];
  brands: Brand[];
  areas: Area[];
  symptoms: Map<string, Symptom>;
  guides: { id: string; h1: string; lead: string; updatedAt: string }[];
  link: (href: string) => string | null;
}

let data: Promise<Data> | undefined;
/** Collections + link resolver, loaded once per build. */
export function getData(): Promise<Data> {
  data ??= (async () => {
    const [services, brands, areas, symptoms, guides, link] = await Promise.all([
      getServices(),
      getBrands(),
      getAreas(),
      getSymptoms(),
      getPages('guide'),
      linker(),
    ]);
    return {
      services,
      brands,
      areas,
      symptoms: new Map(symptoms.map((s) => [s.id, s])),
      guides: guides.map((g) => ({ id: g.data.id, h1: g.data.h1, lead: g.data.lead ?? '', updatedAt: g.data.updatedAt })),
      link,
    };
  })();
  return data;
}

/** Link cards for a `links` block or the related list. Unknown / not-live ids drop out; unbuilt pages print without a link. */
export function cards(d: Data, kind: 'services' | 'brands' | 'areas' | 'guides', ids: readonly string[]): LinkCard[] {
  const out: LinkCard[] = [];
  for (const id of ids) {
    if (kind === 'services') {
      const s = d.services.find((x) => x.id === id);
      if (s) out.push({ id, name: s.data.name, text: s.data.blurb, href: d.link(routes.service(id)) });
    } else if (kind === 'brands') {
      const b = d.brands.find((x) => x.id === id);
      const blurb = (b?.data as { blurb?: string } | undefined)?.blurb ?? '';
      if (b) out.push({ id, name: b.data.name, text: blurb, href: d.link(routes.brand(id)), meta: home.brands.tierLabels[b.data.tier] });
    } else if (kind === 'areas') {
      const a = d.areas.find((x) => x.id === id);
      if (!a) continue;
      const parent = a.data.parent?.id;
      // Sub-areas have no page: they point at the city page that covers them.
      const href = a.data.page ? d.link(routes.area(id)) : parent ? d.link(routes.area(parent)) : null;
      out.push({ id, name: a.data.name, text: a.data.zips.join(' · '), href, meta: a.data.exposure });
    } else {
      const g = d.guides.find((x) => x.id === id);
      if (g) out.push({ id, name: g.h1, text: g.lead, href: d.link(routes.guide(id)) });
    }
  }
  return out;
}

/** Live symptom ids of a `symptoms` block, in the block's order. */
export function symptomItems(d: Data, b: Extract<Block, { type: 'symptoms' }>) {
  return b.items.filter((it) => allowed(it) && d.symptoms.has(it.symptom)).map((it) => ({ ...it, s: d.symptoms.get(it.symptom)! }));
}

const reviewItems = (home.reviews as { items: unknown[] }).items;

/** Does this block render anything in this build? (Gates only; content checks are the validator's.) */
export function blockVisible(d: Data, b: Block, ctx: Ctx): boolean {
  if (!allowed(b)) return false;
  switch (b.type) {
    case 'jobs':
      return IS_PREVIEW || jobsFor({ area: b.area ?? null, machine: b.machine ?? null, brand: b.brand ?? null }).length > 0;
    case 'reviews':
      return IS_PREVIEW || reviewItems.length > 0;
    case 'symptoms':
      return symptomItems(d, b).length > 0;
    case 'links':
      return cards(d, b.kind, b.ids).length > 0;
    case 'zips':
      return Boolean(ctx.area ?? (b as { area?: string }).area);
    default:
      return true;
  }
}

export interface ViewSection extends Section {
  n: string;
  blocks: Block[];
}

/**
 * Sections that render, with their visible blocks and their running number ("01", "02"…). A section whose
 * blocks are all gated out drops, intro and all (its intro introduces content that is not there).
 */
export function viewSections(d: Data, page: Page, ctx: Ctx): ViewSection[] {
  const out: ViewSection[] = [];
  for (const s of page.sections) {
    if (!allowed(s)) continue;
    const blocks = s.blocks.filter((b) => blockVisible(d, b, ctx));
    if (!blocks.length && (s.blocks.length || !s.intro)) continue;
    out.push({ ...s, blocks, n: String(out.length + 1).padStart(2, '0') });
  }
  return out;
}

/** Short label of a section: its eyebrow without a writer's "NN /" prefix, else the id in words. */
export function sectionLabel(s: Section): string {
  const e = (s.eyebrow ?? '').replace(/^\s*\d{1,2}\s*\/\s*/, '').trim();
  return e ? attrText(e) : s.id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
}

/**
 * Where zone A ends (index of the first zone B section). Zone A sits beside the pinned aside; zone B runs
 * the full container width. The split follows what the aside illustrates:
 *   service  through the last section with symptoms or the diagram legend (the drawing explains them)
 *   brand    through the error codes, plus a model/serial label section right after them (the plate)
 *   area     through the last coverage / water / climate section among the first five (the map)
 *   others   no split: every section stays beside the aside (guides, cost, legal, pages)
 * No match: the first three sections.
 */
export function zoneEnd(family: Page['family'], sections: ViewSection[]): number {
  const has = (s: ViewSection, t: Block['type']) => s.blocks.some((b) => b.type === t);
  const last = (list: ViewSection[], f: (s: ViewSection) => boolean) => list.reduce((k, s, i) => (f(s) ? i : k), -1);
  let end: number;
  if (family === 'service') end = last(sections, (s) => has(s, 'symptoms') || has(s, 'diagram'));
  else if (family === 'brand') {
    end = last(sections, (s) => has(s, 'codes'));
    if (end >= 0 && /model|plate|label|tag|serial/.test(sections[end + 1]?.id ?? '')) end++;
  } else if (family === 'area') end = last(sections.slice(0, 5), (s) => /^(coverage|water|climate|coast|inland-heat|heat)/.test(s.id));
  else return sections.length;
  return (end < 0 ? Math.min(3, sections.length) - 1 : end) + 1;
}

/** The page's closing band: the booking CTA of the last section, with that section's text when it has no other content. */
export interface Close {
  /** The absorbed section (its H2, intro and paragraphs print in the band), or null: the band shows the CTA alone. */
  section: ViewSection | null;
  paras: BlockOf<'p'>[];
  cta: BlockOf<'cta'>;
}

/**
 * Takes the last section's single `cta` block out into the closing band. A section that only had that CTA
 * and paragraphs moves into the band whole; otherwise it stays (without the CTA) and the band shows the CTA
 * text alone.
 */
export function splitClose(sections: ViewSection[]): { sections: ViewSection[]; close: Close | null } {
  const last = sections.at(-1);
  const ctas = last ? last.blocks.filter((b): b is BlockOf<'cta'> => b.type === 'cta') : [];
  if (!last || ctas.length !== 1) return { sections, close: null };
  const cta = ctas[0]!;
  const rest = last.blocks.filter((b) => b !== cta);
  if (rest.every((b) => b.type === 'p')) return { sections: sections.slice(0, -1), close: { section: last, paras: rest as BlockOf<'p'>[], cta } };
  return { sections: [...sections.slice(0, -1), { ...last, blocks: rest }], close: { section: null, paras: [], cta } };
}

/**
 * FAQ items that render. Gates: `requires`, and in production the item's own `facts` (an answer with an
 * unknown fact is dropped, not parsed: its token would throw MissingFactError while rendering).
 */
export function viewFaq(page: Page): FaqItem[] {
  return page.faq.filter((q) => allowed(q) && (IS_PREVIEW || factsKnown(q.facts)));
}

type GlobalFaq = { question: string; answer: string; questionHvac?: string; answerHvac?: string; facts?: string[]; requires?: Requires; group?: string; sources?: Source[] };

/**
 * faqs.json items with scope "global" (general questions kept out of the home FAQ): rendered on /faq/ only,
 * so each question still lives on exactly one URL. `group` (optional in faqs.json) joins a page group.
 */
export async function globalFaqs(): Promise<{ items: FaqItem[]; sources: Source[] }> {
  const hvac = hvacEnabled();
  const all = (await getFaqs('global')).map((f) => f.data as unknown as GlobalFaq);
  const items: FaqItem[] = all.map((d) => ({
    q: hvac && d.questionHvac ? d.questionHvac : d.question,
    a: hvac && d.answerHvac ? d.answerHvac : d.answer,
    facts: d.facts ?? [],
    group: d.group ?? 'Good to know',
    ...(d.requires ? { requires: d.requires as FaqItem['requires'] } : {}),
  }));
  const live = items.filter((q) => allowed(q) && (IS_PREVIEW || factsKnown(q.facts)));
  const sources = all.filter((_, i) => live.includes(items[i]!)).flatMap((d) => d.sources ?? []);
  return { items: live, sources };
}

/**
 * Sources that render: `requires` honoured, deduplicated by URL. While HVAC is off (production without a CSLB
 * licence) the page's contractor-licence citations (CSLB, C-20) drop with the HVAC-gated copy they support.
 * `extra` (sources of visible template content, e.g. the /faq/ global questions) is never HVAC-filtered.
 */
export function viewSources(list: readonly Source[], extra: readonly Source[] = []): Source[] {
  const hvac = hvacEnabled();
  const seen = new Set<string>();
  const keep = (s: Source, licenceGate: boolean) => {
    if (!allowed(s as { requires?: Requires }) || seen.has(s.url)) return false;
    if (licenceGate && !hvac && /\bCSLB\b|\bC-20\b/.test(s.label)) return false;
    seen.add(s.url);
    return true;
  };
  return [...list.filter((s) => keep(s, true)), ...extra.filter((s) => keep(s, false))];
}

/** FAQPage entries: visible items whose text has no unknown fact (never a placeholder in JSON-LD). */
export function faqLd(items: FaqItem[]): { question: string; answer: string }[] {
  return items
    .filter((q) => factsKnown(q.facts))
    .map((q) => ({ question: plainText(q.q), answer: plainText(q.a) }))
    .filter((q): q is { question: string; answer: string } => Boolean(q.question && q.answer));
}

export interface TocEntry {
  id: string;
  /** Short label (section eyebrow). */
  label: string;
  /** The full H2 (link title when it differs). */
  title: string;
  /** Running number, as printed on the section. */
  n: string;
}

/** Id for the FAQ section that never collides with a JSON section id. */
export const faqId = (page: Page): string => (page.sections.some((s) => s.id === 'faq') ? 'questions' : 'faq');

/** "On this page": the sections in render order, then the FAQ (faqN = its number). */
export function toc(sections: ViewSection[], page: Page, faq: FaqItem[], faqN = ''): TocEntry[] {
  return [
    ...sections.map((s) => ({ id: s.id, label: sectionLabel(s), title: attrText(s.h2), n: s.n })),
    ...(faq.length ? [{ id: faqId(page), label: 'Questions', title: 'Questions and answers', n: faqN }] : []),
  ];
}

/** Section numbers continue after the JSON sections for template sections (FAQ, related, sources). */
export const num = (i: number): string => String(i).padStart(2, '0');

export { routeOf };
