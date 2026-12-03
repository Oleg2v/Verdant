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
import { getPages, linker, routeOf, type Block, type FaqItem, type Page, type Section, type Source } from '../../lib/pages';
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

/** Sections that render, with their visible blocks and their running number ("01", "02"…). */
export function viewSections(d: Data, page: Page, ctx: Ctx): ViewSection[] {
  const out: ViewSection[] = [];
  for (const s of page.sections) {
    if (!allowed(s)) continue;
    const blocks = s.blocks.filter((b) => blockVisible(d, b, ctx));
    if (!blocks.length && !s.intro) continue;
    out.push({ ...s, blocks, n: String(out.length + 1).padStart(2, '0') });
  }
  return out;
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
    ...(d.requires ? { requires: d.requires } : {}),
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
  label: string;
}

/** Id for the FAQ section that never collides with a JSON section id. */
export const faqId = (page: Page): string => (page.sections.some((s) => s.id === 'faq') ? 'questions' : 'faq');

export function toc(sections: ViewSection[], page: Page, faq: FaqItem[]): TocEntry[] {
  return [
    ...sections.map((s) => ({ id: s.id, label: attrText(s.h2) })),
    ...(faq.length ? [{ id: faqId(page), label: 'Questions' }] : []),
  ];
}

/** Section numbers continue after the JSON sections for template sections (FAQ, related, sources). */
export const num = (i: number): string => String(i).padStart(2, '0');

export { routeOf };
