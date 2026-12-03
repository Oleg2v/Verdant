/**
 * Diagnose fragments: /diagnose/<machine>.json = { html } with one machine's full panel
 * (drawing + every symptom card), rendered from the same component the page uses.
 *
 * The home page ships only its first machine in full; the script (src/scripts/diagnose.ts) fetches
 * the others from here on idle or when the machine is picked. Not a page: no sitemap entry, nothing
 * links to it. Only machines with live symptoms are built (HVAC follows the feature gate).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import DiagnosePanel from '../../components/sections/DiagnosePanel.astro';
import { getPanels, type DxPanel } from '../../components/sections/diagnose-data';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getPanels()).map((panel) => ({ params: { machine: panel.m }, props: { panel } }));

export const GET: APIRoute = async ({ props }) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(DiagnosePanel, { props: { id: 'dx', panel: props.panel as DxPanel } });
  return new Response(JSON.stringify({ html: html.replace(/>\s+</g, '><').trim() }), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
