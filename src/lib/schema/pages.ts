import { brand } from '../facts';
import { canonicalUrl } from '../seo';
import { ids, ref, siteUrl, type Node } from './ids';

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website(),
    url: siteUrl(),
    name: brand.name,
    alternateName: brand.short,
    publisher: ref(ids.business()),
    inLanguage: 'en-US',
  };
}

export interface WebPageOpts {
  path: string;
  name: string;
  description?: string | undefined;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage' | 'Article';
  /** @id of the main entity (business, service, place). */
  about?: string | undefined;
  mentions?: string[];
  breadcrumb?: boolean;
  dateModified?: Date | string | undefined;
}

export function webPageNode(o: WebPageOpts): Node {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': ids.webpage(o.path),
    url: canonicalUrl(o.path),
    name: o.name,
    ...(o.description ? { description: o.description } : {}),
    isPartOf: ref(ids.website()),
    ...(o.about ? { about: ref(o.about) } : {}),
    ...(o.mentions?.length ? { mentions: o.mentions.map(ref) } : {}),
    ...(o.breadcrumb ? { breadcrumb: ref(ids.breadcrumb(o.path)) } : {}),
    ...(o.dateModified ? { dateModified: new Date(o.dateModified).toISOString().slice(0, 10) } : {}),
    inLanguage: 'en-US',
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for a page. Pass the trail WITHOUT Home; it is prepended. Mirror it in the visible nav. */
export function breadcrumbNode(path: string, trail: Crumb[]): Node {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(path),
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

export interface QA {
  question: string;
  answer: string;
}

/** FAQPage: ONLY questions and answers that are visible on the page, word for word (doc 05 §3.6). */
export function faqNode(path: string, items: QA[]): Node | undefined {
  if (!items.length) return undefined;
  return {
    '@type': 'FAQPage',
    '@id': ids.faq(path),
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };
}

export interface ArticleOpts {
  path: string;
  headline: string;
  description?: string;
  datePublished: string;
  dateModified: string;
  /** A consenting technician; omitted = the business is the author. Never invent a person. */
  author?: { name: string; role?: string | undefined } | null;
  /** Absolute image URL (Google's Article rich result wants one): the page's OG image. */
  image?: string | undefined;
}

/** Article for guides and the cost guide (doc 05 §3.5). Publisher and default author: the business. */
export function articleNode(o: ArticleOpts): Node {
  return {
    '@type': 'Article',
    '@id': `${canonicalUrl(o.path)}#article`,
    headline: o.headline.slice(0, 110),
    ...(o.description ? { description: o.description } : {}),
    url: canonicalUrl(o.path),
    mainEntityOfPage: ref(ids.webpage(o.path)),
    ...(o.image ? { image: o.image } : {}),
    datePublished: o.datePublished,
    dateModified: o.dateModified,
    author: o.author
      ? { '@type': 'Person', name: o.author.name, ...(o.author.role ? { jobTitle: o.author.role } : {}), worksFor: ref(ids.business()) }
      : ref(ids.business()),
    publisher: ref(ids.business()),
    inLanguage: 'en-US',
  };
}

export interface ListEntry {
  name: string;
  path: string;
}

/** ItemList for hub pages (CollectionPage mainEntity): only pages that are linked on the hub. */
export function itemListNode(path: string, items: ListEntry[], name?: string): Node | undefined {
  if (!items.length) return undefined;
  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl(path)}#list`,
    ...(name ? { name } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: canonicalUrl(x.path) })),
  };
}
