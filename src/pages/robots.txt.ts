import type { APIRoute } from 'astro';
import { IS_PREVIEW } from '../lib/mode';

/**
 * Preview: block everything (pages also send X-Robots-Tag + meta noindex).
 * Production: allow, keep /admin/ and /api/ out, point at the sitemap.
 */
export const GET: APIRoute = ({ site }) => {
  const body = IS_PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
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
