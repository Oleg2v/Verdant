/**
 * JSON-LD builders. Compose a page graph and pass it to <Base jsonLd={...}> (rendered by JsonLd.astro):
 *
 *   const graph = buildGraph(
 *     webPageNode({ path, name: seo.title, about: ids.service(path), breadcrumb: true }),
 *     serviceNode(service, areas, intro),
 *     breadcrumbNode(path, [{ name: 'Services', path: '/services/' }, { name: service.data.name, path }]),
 *     faqNode(path, visibleFaqs),
 *   );
 *
 * Every page also gets WebSite + a business @id reference automatically (Base.astro adds websiteNode()).
 * Never put a placeholder in JSON-LD: builders omit unknown facts. No AggregateRating/Review (doc 05 §2.4).
 */
import type { Node } from './ids';

export * from './ids';
export * from './business';
export * from './services';
export * from './pages';
export * from './places';

export interface Graph {
  '@context': 'https://schema.org';
  '@graph': Node[];
}

export function buildGraph(...nodes: Array<Node | Node[] | undefined | null | false>): Graph {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.flat().filter((n): n is Node => Boolean(n)),
  };
}
