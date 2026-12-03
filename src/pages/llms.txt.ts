import type { APIRoute } from 'astro';
import { plainText } from '../lib/copy';
import { getAreas, getBrands, getServices } from '../lib/content';
import { brand, serviceRegion } from '../lib/facts';
import { getPage, getPages, linker } from '../lib/pages';
import { routes } from '../lib/site';
import { businessDescription } from '../lib/schema/business';

/**
 * /llms.txt (doc 07 §9.6): generated from the same collections as the pages, so it never drifts.
 * Lists only pages that are built and linkable (linker(): in production a city page held back by the
 * area index gate, or the empty /guides/ hub, is left out), with the page's own H1/lead where it has one.
 */
export const GET: APIRoute = async ({ site }) => {
  const [services, brands, areas, guides, link] = await Promise.all([
    getServices(),
    getBrands(),
    getAreas({ pages: true }),
    getPages('guide'),
    linker(),
  ]);
  const url = (p: string) => new URL(p, site).href;
  const item = (name: string, path: string, note?: string) => (link(path) ? [`- [${name}](${url(path)})${note ? `: ${note}` : ''}`] : []);
  const txt = (s: string | undefined) => (s ? (plainText(s) ?? undefined) : undefined);
  const section = (title: string, lines: string[]) => (lines.length ? [`## ${title}`, ...lines, ''] : []);
  const page = async (family: 'cost' | 'page', id: string) => (await getPage(family, id))?.data;
  const [cost, about, faq, contact, reviews] = await Promise.all([
    page('cost', 'appliance-repair-cost'),
    page('page', 'about'),
    page('page', 'faq'),
    page('page', 'contact'),
    page('page', 'reviews'),
  ]);

  const lines = [
    `# ${brand.name}`,
    '',
    `> ${businessDescription()}`,
    '',
    `Service region: ${serviceRegion.long}.`,
    '',
    ...section('Repairs', [
      ...item('All services', routes.services),
      ...services.flatMap((s) => item(s.data.name, routes.service(s.id), s.data.blurb)),
    ]),
    ...section('Brands', [...item('All brands', routes.brands), ...brands.flatMap((b) => item(b.data.name, routes.brand(b.id)))]),
    ...section('Service areas', [
      `- [San Diego](${url('/')})`,
      ...item('All service areas', routes.areas),
      ...areas.flatMap((a) => item(a.data.name, routes.area(a.id))),
    ]),
    ...section('Guides', [
      ...item('All guides', routes.guides),
      ...(cost ? item(txt(cost.h1) ?? 'Repair costs', routes.pricing, txt(cost.seo.description)) : []),
      ...guides.flatMap((g) => item(txt(g.data.h1) ?? g.data.id, routes.guide(g.data.id), txt(g.data.seo.description))),
    ]),
    ...section('Company', [
      ...(about ? item('About', routes.about) : []),
      ...(faq ? item('FAQ', routes.faq) : []),
      ...(reviews ? item('Reviews', routes.reviews) : []),
      ...(contact ? item('Contact', routes.contact) : []),
    ]),
    '## Booking',
    `- [Book a repair](${url(routes.book)})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
