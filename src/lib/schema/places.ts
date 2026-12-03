import type { Area } from '../content';
import type { Node } from './ids';

/** City/Place reference for areaServed (doc 05 §3.3). Only areas we list; never a fake geo. */
export function placeRef(area: Area): Node {
  return {
    '@type': area.data.kind === 'city' ? 'City' : 'Place',
    name: area.data.name,
    ...(area.data.wikipedia ? { sameAs: area.data.wikipedia } : {}),
  };
}

/** areaServed list for the business node: the core city, launch (primary) areas and secondary cities the copy names. */
export function areaServed(areas: Area[]): Node[] {
  return areas
    .filter((a) => a.data.tier === 'core' || a.data.tier === 'primary' || (a.data.tier === 'secondary' && a.data.kind === 'city'))
    .map(placeRef);
}
