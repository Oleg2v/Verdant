/**
 * Collection access with publish gates (doc 07 §11.2). Templates should use these instead of
 * calling getCollection() directly, so gating is identical everywhere.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { IS_PREVIEW } from './mode';
import { hvacEnabled } from './facts';
import type { MachineId } from './taxonomy';

export type Service = CollectionEntry<'services'>;
export type Brand = CollectionEntry<'brands'>;
export type Area = CollectionEntry<'areas'>;
export type Faq = CollectionEntry<'faqs'>;
export type Symptom = CollectionEntry<'symptoms'>;

type Status = 'draft' | 'review' | 'published';

/** published: everywhere. review: preview builds only. draft: never. */
export function isLive(status: Status): boolean {
  return status === 'published' || (IS_PREVIEW && status === 'review');
}

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

/** Live services. HVAC services only when hvacEnabled() (flag + CSLB licence in production). */
export async function getServices(opts: { category?: 'appliance' | 'hvac' } = {}): Promise<Service[]> {
  const all = await getCollection('services', (s) => isLive(s.data.status));
  return all
    .filter((s) => s.data.category === 'appliance' || hvacEnabled())
    .filter((s) => !opts.category || s.data.category === opts.category)
    .sort(byOrder);
}

export async function getServiceByMachine(machine: MachineId): Promise<Service | undefined> {
  return (await getServices()).find((s) => s.data.machine === machine);
}

const TIER_ORDER = { luxury: 0, premium: 1, standard: 2 } as const;

/** Live brands, luxury first (doc 06 home §5). */
export async function getBrands(): Promise<Brand[]> {
  const all = await getCollection('brands', (b) => isLive(b.data.status));
  return all.sort((a, b) => TIER_ORDER[a.data.tier] - TIER_ORDER[b.data.tier] || a.data.order - b.data.order);
}

/** Live areas. `pages: true` = only areas that get their own /service-areas/<id>/ page. */
export async function getAreas(opts: { pages?: boolean; tiers?: Area['data']['tier'][] } = {}): Promise<Area[]> {
  const all = await getCollection('areas', (a) => isLive(a.data.status));
  return all
    .filter((a) => (opts.pages ? a.data.page : true))
    .filter((a) => !opts.tiers || opts.tiers.includes(a.data.tier))
    .sort(byOrder);
}

export async function getFaqs(scope?: Faq['data']['scope']): Promise<Faq[]> {
  const all = await getCollection('faqs', (f) => isLive(f.data.status));
  return all.filter((f) => !scope || f.data.scope === scope).sort(byOrder);
}

export async function getSymptoms(machine?: MachineId): Promise<Symptom[]> {
  const all = await getCollection('symptoms', (s) => isLive(s.data.status));
  const hvac = hvacEnabled();
  return all
    .filter((s) => !machine || s.data.machine === machine)
    .filter((s) => hvac || (s.data.machine !== 'ac' && s.data.machine !== 'furnace'))
    .sort(byOrder);
}

/** All ZIPs we list (for booking-form "we may not reach you" hints; not a hard gate). */
export async function getServiceZips(): Promise<string[]> {
  const areas = await getAreas();
  return [...new Set(areas.flatMap((a) => a.data.zips))].sort();
}
