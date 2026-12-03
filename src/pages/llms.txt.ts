import type { APIRoute } from 'astro';
import { getAreas, getBrands, getServices } from '../lib/content';
import { brand, serviceRegion } from '../lib/facts';
import { routes } from '../lib/site';
import { businessDescription } from '../lib/schema/business';

/** /llms.txt (doc 07 §9.6): generated from the same collections as the pages, so it never drifts. */
export const GET: APIRoute = async ({ site }) => {
  const [services, brands, areas] = await Promise.all([getServices(), getBrands(), getAreas({ pages: true })]);
  const url = (p: string) => new URL(p, site).href;
  const lines = [
    `# ${brand.name}`,
    '',
    `> ${businessDescription()}`,
    '',
    `Service region: ${serviceRegion.long}.`,
    '',
    '## Repairs',
    ...services.map((s) => `- [${s.data.name}](${url(routes.service(s.id))}): ${s.data.blurb}`),
    '',
    '## Brands',
    ...brands.map((b) => `- [${b.data.name}](${url(routes.brand(b.id))})`),
    '',
    '## Service areas',
    `- [San Diego](${url('/')})`,
    ...areas.map((a) => `- [${a.data.name}](${url(routes.area(a.id))})`),
    '',
    '## Booking',
    `- [Book a repair](${url(routes.book)})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
