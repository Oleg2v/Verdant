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
