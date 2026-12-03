import { factValue, hasFact, hvacEnabled } from '../facts';
import type { Area, Service } from '../content';
import { canonicalUrl } from '../seo';
import { routes } from '../site';
import { ids, ref, type Node } from './ids';
import { areaServed } from './places';

/** Site-wide catalogue (home page). Each offer points at the service page's #service node. */
export function offerCatalogNode(services: Service[]): Node {
  return {
    '@type': 'OfferCatalog',
    '@id': ids.catalog(),
    name: hvacEnabled() ? 'Home appliance and HVAC repair services' : 'Home appliance repair services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': ids.service(routes.service(s.id)),
        name: s.data.name,
        url: canonicalUrl(routes.service(s.id)),
      },
    })),
  };
}

/**
 * Service page node (doc 05 §3.4). `offers` only when a real diagnostic fee is known AND printed on the page.
 * @param description the page's visible first paragraph
 */
export function serviceNode(service: Service, areas: Area[], description: string): Node {
  const path = routes.service(service.id);
  const fee = factValue('pricing.diagnosticFee') as number | null;
  const partsDays = factValue('warranty.partsDays') as number | null;
  return {
    '@type': 'Service',
    '@id': ids.service(path),
    name: service.data.name,
    serviceType: service.data.name,
    category: service.data.category === 'hvac' ? 'HVAC repair' : 'Appliance repair',
    description,
    url: canonicalUrl(path),
    provider: ref(ids.business()),
    areaServed: areaServed(areas),
    ...(fee !== null
      ? {
          offers: {
            '@type': 'Offer',
            name: 'In-home diagnostic visit',
            price: fee,
            priceCurrency: 'USD',
            ...(hasFact('warranty.partsDays') && partsDays
              ? {
                  warranty: {
                    '@type': 'WarrantyPromise',
                    durationOfWarranty: { '@type': 'QuantitativeValue', value: partsDays, unitCode: 'DAY' },
                  },
                }
              : {}),
          },
        }
      : {}),
  };
}

export interface TopicServiceOpts {
  path: string;
  /** e.g. "Sub-Zero appliance repair", "Appliance repair in La Jolla". */
  name: string;
  serviceType: string;
  description?: string | null | undefined;
  /** Place nodes or references. */
  areaServed: Node | Node[];
}

/**
 * Service node for brand and area pages (doc 05 §3.4): provider -> #business, no `brand` property
 * (we are not the manufacturer's agent), no logo, no offers (the fee lives on service pages).
 */
export function topicServiceNode(o: TopicServiceOpts): Node {
  return {
    '@type': 'Service',
    '@id': ids.service(o.path),
    name: o.name,
    serviceType: o.serviceType,
    category: 'Appliance repair',
    ...(o.description ? { description: o.description } : {}),
    url: canonicalUrl(o.path),
    provider: ref(ids.business()),
    areaServed: o.areaServed,
  };
}
