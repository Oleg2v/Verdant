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
  description?: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage' | 'Article';
  /** @id of the main entity (business, service, place). */
  about?: string;
  mentions?: string[];
  breadcrumb?: boolean;
  dateModified?: Date | string;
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
