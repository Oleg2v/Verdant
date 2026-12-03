import type { APIRoute } from 'astro';
import { IS_PREVIEW } from '../lib/mode';

/**
 * Preview: crawlers may fetch pages, so they see the noindex (X-Robots-Tag + meta robots) and drop
 * them; a Disallow would hide the noindex and leave URL-only index entries. No Sitemap line.
 * Production: allow, keep /admin/ and /api/ out, point at the sitemap.
 */
export const GET: APIRoute = ({ site }) => {
  const body = IS_PREVIEW
    ? 'User-agent: *\nAllow: /\n'
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin/',
        'Disallow: /api/',
        '',
        `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
