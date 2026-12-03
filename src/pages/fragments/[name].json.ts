/**
 * Deferred drawing fragments: /fragments/<name>.json = { html }. Large, decorative inline SVGs that sit
 * well below the fold are fetched when they near the viewport (src/components/ui/Deferred.astro), so
 * the page HTML stays inside its 30 KB brotli budget (doc 06 §9.1). Rendered from the same components
 * the pages use. Not pages: no sitemap entry, nothing links to them.
 *
 *   hero-heat      the HEAT drawing of HeroDiagram (just the <svg>; the hero inlines the COLD one)
 *   area-map       AreaMap (service area drawing)
 *   ac, furnace    HVAC drawings (built only when hvacEnabled())
 *   service-zips   { zips: { "92037": ["La Jolla", 0] } } for the ZIP hint (1 = boundary area)
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import AreaMap from '../../components/diagrams/AreaMap.astro';
import HeroDiagram from '../../components/diagrams/HeroDiagram.astro';
import Ac from '../../components/diagrams/Ac.astro';
import Furnace from '../../components/diagrams/Furnace.astro';
import { getAreas } from '../../lib/content';
import { hvacEnabled } from '../../lib/facts';

type Name = 'hero-heat' | 'area-map' | 'ac' | 'furnace' | 'service-zips';

export const getStaticPaths: GetStaticPaths = () =>
  (['hero-heat', 'area-map', 'service-zips', ...(hvacEnabled() ? ['ac', 'furnace'] : [])] as Name[]).map((name) => ({ params: { name } }));

const json = (data: unknown) =>
  new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json; charset=utf-8' } });

export const GET: APIRoute = async ({ params }) => {
  const name = params.name as Name;
  if (name === 'service-zips') {
    const zips: Record<string, [string, 0 | 1]> = {};
    for (const a of await getAreas()) for (const z of a.data.zips) zips[z] ??= [a.data.name, a.data.tier === 'boundary' ? 1 : 0];
    return json({ zips });
  }
  const container = await AstroContainer.create();
  if (name === 'hero-heat') {
    const out = await container.renderToString(HeroDiagram, { props: { only: 'heat' } });
    const svg = out.slice(out.indexOf('<svg'), out.lastIndexOf('</svg>') + 6);
    return json({ html: svg.replace(/>\s+</g, '><').trim() });
  }
  const html =
    name === 'area-map'
      ? await container.renderToString(AreaMap, { props: { id: 'area-map' } })
      : await container.renderToString(name === 'ac' ? Ac : Furnace, {
          props: { id: `fig-${name}`, exploded: true, class: 'deferred__svg' },
        });
  return json({ html: html.replace(/>\s+</g, '><').trim() });
};
