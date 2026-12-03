/**
 * Stable JSON-LD @ids (doc 05 §3.1, doc 07 §9.5). One business entity for the whole site.
 * Page-level ids hang off the canonical page URL: {url}#webpage, #breadcrumb, #service, #faq, #place.
 */
import { canonicalUrl } from '../seo';

/** Entity ids live on the production origin in every build mode (see CANONICAL_ORIGIN). */
export const siteUrl = (): string => canonicalUrl('/');

export const ids = {
  business: () => `${siteUrl()}#business`,
  website: () => `${siteUrl()}#website`,
  logo: () => `${siteUrl()}#logo`,
  catalog: () => `${siteUrl()}#services`,
  bhgs: () => `${siteUrl()}#bhgs`,
  cslb: () => `${siteUrl()}#cslb`,
  webpage: (path: string) => `${canonicalUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${canonicalUrl(path)}#breadcrumb`,
  service: (path: string) => `${canonicalUrl(path)}#service`,
  faq: (path: string) => `${canonicalUrl(path)}#faq`,
  place: (path: string) => `${canonicalUrl(path)}#place`,
};

export const ref = (id: string) => ({ '@id': id });

/** A JSON-LD node. Builders drop undefined keys; JSON.stringify skips them anyway. */
export type Node = Record<string, unknown>;
