/**
 * The single business node (doc 05 §3.3). Unknown facts are OMITTED, never placeholdered:
 * JSON-LD must only state what the page visibly states.
 */
import { brand, business, factValue, hasFact, hvacEnabled, serviceRegion } from '../facts';
import type { Area, Service } from '../content';
import { absoluteUrl, CANONICAL_ORIGIN } from '../seo';
import { ids, ref, siteUrl, type Node } from './ids';
import { areaServed } from './places';
import { plainText } from '../copy';
import home from '../../content/site/home.json';

const DAY: Record<string, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

export function businessTypes(): string[] {
  return hvacEnabled() ? ['HomeAndConstructionBusiness', 'HVACBusiness'] : ['HomeAndConstructionBusiness'];
}

/** Same sentence the footer prints, so the description is visible text. */
export function businessDescription(): string {
  return `${brand.name} is an independent ${hvacEnabled() ? 'appliance and HVAC' : 'appliance'} repair company serving ${serviceRegion.long}.`;
}

export function credentialNodes(): Node[] {
  const out: Node[] = [];
  if (hasFact('licenses.bhgs')) {
    out.push({
      '@type': 'EducationalOccupationalCredential',
      name: 'California Electronic and Appliance Repair Dealer Registration',
      credentialCategory: 'State registration',
      identifier: factValue('licenses.bhgs'),
      recognizedBy: ref(ids.bhgs()),
    });
  }
  if (hvacEnabled() && hasFact('licenses.cslb')) {
    out.push({
      '@type': 'EducationalOccupationalCredential',
      name: `California Contractor License, Class ${business.licenses.cslbClass} Warm-Air Heating, Ventilating and Air-Conditioning`,
      credentialCategory: 'State contractor license',
      identifier: factValue('licenses.cslb'),
      recognizedBy: ref(ids.cslb()),
    });
  }
  return out;
}

export function governmentNodes(): Node[] {
  const out: Node[] = [];
  if (hasFact('licenses.bhgs')) {
    out.push({
      '@type': 'GovernmentOrganization',
      '@id': ids.bhgs(),
      name: 'California Bureau of Household Goods and Services',
      url: 'https://bhgs.dca.ca.gov/',
    });
  }
  if (hvacEnabled() && hasFact('licenses.cslb')) {
    out.push({
      '@type': 'GovernmentOrganization',
      '@id': ids.cslb(),
      name: 'Contractors State License Board',
      url: 'https://www.cslb.ca.gov/',
    });
  }
  return out;
}

function addressNode(): Node | undefined {
  const a = business.address;
  if (!a.street || !a.locality || !a.postalCode) return undefined;
  return {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.locality,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

function hoursNodes(): Node[] | undefined {
  if (!business.hours?.length) return undefined;
  return business.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days.map((d) => DAY[d]),
    opens: h.opens,
    closes: h.closes,
  }));
}

/** The one verifiable price (doc 00): the diagnostic visit, described with the sentence the page prints. */
function diagnosticOffer(): Node {
  if (!hasFact('pricing.diagnosticFee')) return {};
  const description = plainText(home.hero.status.fee.text);
  return {
    makesOffer: {
      '@type': 'Offer',
      name: 'In-home diagnostic visit',
      price: factValue('pricing.diagnosticFee'),
      priceCurrency: 'USD',
      ...(description ? { description } : {}),
      itemOffered: { '@type': 'Service', name: 'Appliance diagnostic visit', provider: ref(ids.business()) },
    },
  };
}

const logoNode = (): Node => ({
  '@type': 'ImageObject',
  '@id': ids.logo(),
  url: absoluteUrl('/icon-512.png', CANONICAL_ORIGIN),
  width: 512,
  height: 512,
});

/**
 * Compact business node for every page except home (Base.astro adds it when the page graph has no
 * business node). Validators do not follow @id across URLs, so the page's own refs (WebSite.publisher,
 * Article.author/publisher, Service.provider) need the type and name on the page. Known facts only.
 */
export function businessStubNode(): Node {
  return {
    '@type': businessTypes(),
    '@id': ids.business(),
    name: brand.name,
    url: siteUrl(),
    logo: logoNode(),
    image: absoluteUrl('/og/default.png', CANONICAL_ORIGIN),
    ...(hasFact('phone.e164') ? { telephone: factValue('phone.e164') } : {}),
    ...(addressNode() ? { address: addressNode() } : {}),
  };
}

/**
 * Full business node (home page). Other pages carry businessStubNode() with the same @id.
 * @param services live services (getServices()), @param areas live areas (getAreas())
 */
export function businessNode(services: Service[], areas: Area[]): Node {
  const credentials = credentialNodes();
  const payment = factValue('pricing.paymentMethods') as string[] | null;
  return {
    '@type': businessTypes(),
    '@id': ids.business(),
    name: brand.name,
    alternateName: brand.short,
    ...(hasFact('brand.legalName') ? { legalName: factValue('brand.legalName') } : {}),
    url: siteUrl(),
    logo: logoNode(),
    image: absoluteUrl('/og/default.png', CANONICAL_ORIGIN),
    description: businessDescription(),
    ...(hasFact('phone.e164') ? { telephone: factValue('phone.e164') } : {}),
    ...(hasFact('email') ? { email: factValue('email') } : {}),
    ...(addressNode() ? { address: addressNode() } : {}),
    ...(business.geo ? { geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lon } } : {}),
    areaServed: areaServed(areas),
    ...(hoursNodes() ? { openingHoursSpecification: hoursNodes() } : {}),
    ...(credentials.length ? { hasCredential: credentials } : {}),
    knowsAbout: services.map((s) => s.data.name),
    hasOfferCatalog: ref(ids.catalog()),
    ...diagnosticOffer(),
    currenciesAccepted: 'USD',
    ...(payment?.length ? { paymentAccepted: payment.join(', ') } : {}),
    ...(business.sameAs.length ? { sameAs: business.sameAs } : {}),
  };
}
