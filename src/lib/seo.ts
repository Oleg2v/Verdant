/**
 * SEO helpers. Head.astro consumes `SeoProps`; check-seo.mjs enforces the same limits on dist/.
 */
import { brand, business } from './facts';
import { normalizePath } from './site';

export const TITLE_MAX = 60; // doc 04 §6.0.9
export const DESCRIPTION_MAX = 155;

export interface SeoProps {
  /** ≤ 60 chars. Use the doc 04 §6 title verbatim where one exists. */
  title: string;
  /** ≤ 155 chars, unique per page. */
  description: string;
  /** Canonical path override. Default: the current URL path. `false` = no canonical (404). */
  canonical?: string | false;
  /** Force noindex (e.g. thank-you pages). Preview builds are always noindex. */
  noindex?: boolean;
  /** Absolute or root-relative 1200×630 image. Default: /og/default.png */
  ogImage?: string;
  ogImageAlt?: string;
  /** Social title/description when they should differ from <title>/meta description. */
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'article';
}

export const DEFAULT_OG_IMAGE = '/og/default.png';

/** Absolute URL on the configured site origin (preview: sd-repair.kikkey.com, prod: appliancehvacexperts.com). */
export function absoluteUrl(pathOrUrl: string, site: URL | string | undefined = import.meta.env.SITE): string {
  return new URL(pathOrUrl, site).href;
}

/**
 * Canonical origin: always production, also on previews (doc 07 §9.2), so a preview URL that gets
 * shared or indexed consolidates to the real site. Sitemap and robots stay on the build's own host.
 */
export const CANONICAL_ORIGIN: string = business.domain.production;

export function canonicalUrl(pathname: string, site: URL | string = CANONICAL_ORIGIN): string {
  return absoluteUrl(normalizePath(pathname), site);
}

/** Append " | Repair Experts" only when it still fits (doc 04 §6.0.9). */
export function withBrand(title: string): string {
  const suffixed = `${title} | ${brand.short}`;
  return suffixed.length <= TITLE_MAX ? suffixed : title;
}

/** Dev-time guard; check-seo.mjs is the hard gate. */
export function seoWarnings(seo: Pick<SeoProps, 'title' | 'description'>): string[] {
  const w: string[] = [];
  if (seo.title.length > TITLE_MAX) w.push(`title is ${seo.title.length} chars (max ${TITLE_MAX}): "${seo.title}"`);
  if (seo.description.length > DESCRIPTION_MAX) w.push(`description is ${seo.description.length} chars (max ${DESCRIPTION_MAX})`);
  if (seo.description.length < 50) w.push('description is under 50 chars');
  return w;
}

/** JSON for <script type="application/ld+json">: `<` escaped so content can never close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
