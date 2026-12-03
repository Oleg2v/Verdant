/**
 * /site.webmanifest, generated so the app name follows the advertised brand: the HVAC name only while
 * HVAC is enabled (flag + CSLB C-20 licence in production), otherwise the appliance-only name (B&P §7027.1).
 * Content-Type and caching: src/lib/headers.mjs.
 */
import type { APIRoute } from 'astro';
import { brand } from '../lib/facts';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: brand.name,
        short_name: brand.short,
        start_url: '/',
        display: 'browser',
        background_color: '#F4F2ED',
        theme_color: '#F4F2ED',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      null,
      2,
    ),
    { headers: { 'content-type': 'application/manifest+json' } },
  );
