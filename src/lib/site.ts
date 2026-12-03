import { allowed, type Requires } from './copy';
import { IS_PREVIEW } from './mode';

/**
 * Route helpers and navigation. Internal links ALWAYS use the final URL form
 * (trailing slash, no .html) so no click costs a redirect hop (doc 10 §4.1).
 */
export const routes = {
  home: '/',
  services: '/services/',
  service: (id: string) => `/${id}/`,
  brands: '/brands/',
  brand: (id: string) => `/brands/${id}/`,
  areas: '/service-areas/',
  area: (id: string) => `/service-areas/${id}/`,
  guides: '/guides/',
  guide: (slug: string) => `/guides/${slug}/`,
  pricing: '/appliance-repair-cost/',
  faq: '/faq/',
  reviews: '/reviews/',
  about: '/about/',
  contact: '/contact/',
  book: '/book/',
  privacy: '/privacy/',
  terms: '/terms/',
  accessibility: '/accessibility/',
} as const;

/** A fetched JSON fragment, versioned per build so it can be cached immutable (doc 10 §4.1). */
export const versioned = (path: string): string => `${path}?v=${__BUILD_ID__}`;

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Guides join the header only once at least 3 guide pages are live (status + `requires`, same rule as
 * src/lib/pages.ts; read eagerly here because the header is synchronous). Server-side module only.
 */
const GUIDE_FILES = import.meta.glob<{ default: { status?: string; requires?: Requires } }>('../content/pages/guides/*.json', {
  eager: true,
});
const LIVE_GUIDES = Object.values(GUIDE_FILES).filter(
  ({ default: g }) => (g?.status === 'published' || (IS_PREVIEW && g?.status === 'review')) && allowed(g),
).length;
export const GUIDES_IN_NAV = LIVE_GUIDES >= 3;

/** Desktop header nav (doc 06 §8.1): these five (Guides once 3 guides are live). */
export const PRIMARY_NAV: NavItem[] = [
  { label: 'Services', href: routes.services },
  { label: 'Brands', href: routes.brands },
  { label: 'Areas', href: routes.areas },
  ...(GUIDES_IN_NAV ? [{ label: 'Guides', href: routes.guides }] : []),
  { label: 'Pricing', href: routes.pricing },
];

export const COMPANY_NAV: NavItem[] = [
  { label: 'About', href: routes.about },
  { label: 'Reviews', href: routes.reviews },
  { label: 'FAQ', href: routes.faq },
  { label: 'Contact', href: routes.contact },
];

export const LEGAL_NAV: NavItem[] = [
  { label: 'Privacy', href: routes.privacy },
  { label: 'Terms', href: routes.terms },
  { label: 'Accessibility', href: routes.accessibility },
];

/** Normalise a pathname to the canonical form: leading + trailing slash, no index.html. */
export function normalizePath(pathname: string): string {
  let p = pathname.split(/[?#]/)[0] || '/';
  p = p.replace(/\/index\.html$/, '/').replace(/\.html$/, '/');
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p.replace(/\/{2,}/g, '/');
}

export function isCurrent(href: string, pathname: string): boolean {
  const a = normalizePath(href);
  const b = normalizePath(pathname);
  return a === '/' ? b === '/' : b === a || b.startsWith(a);
}
