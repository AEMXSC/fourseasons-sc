/**
 * schema.org JSON-LD from the records, rendered on the server so crawlers and agents read the
 * page's facts without running it. Only fields the record has; nothing invented.
 */
import type { Graph } from '../records.ts';
import { toCampaign } from '../records.ts';
import { toExperienceB, toOfferB, toPropertyB, toRestaurant } from './model.ts';

type Node = Record<string, unknown>;
const clean = (node: Node): Node => Object.fromEntries(Object.entries(node).filter(([, v]) => v !== '' && v !== undefined && v !== null && !(Array.isArray(v) && !v.length)));

const ORG: Node = { '@type': 'Organization', '@id': 'https://www.fourseasons.com/#org', name: 'Four Seasons Hotels and Resorts', url: 'https://www.fourseasons.com/' };

function hotel(graph: Graph, path: string, base: string): Node | null {
  const rec = graph[path];
  if (!rec) return null;
  const p = toPropertyB(rec.data, base);
  return clean({
    '@type': 'Resort', name: p.name, description: p.summary, image: p.image.src, url: p.bookingUrl, telephone: p.phone,
    address: p.address ? { '@type': 'PostalAddress', streetAddress: p.address, addressCountry: p.country } : '',
    amenityFeature: p.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a, value: true })),
    brand: { '@id': ORG['@id'] },
  });
}

function nodeFor(graph: Graph, path: string, base: string): Node | null {
  const rec = graph[path];
  if (!rec) return null;
  if (rec.schemaName === 'property') return hotel(graph, path, base);
  if (rec.schemaName === 'experience') {
    const x = toExperienceB(rec.data, base);
    return clean({
      '@type': 'TouristTrip', name: x.title, description: x.summary, image: x.image.src, url: x.bookingUrl,
      duration: x.durationMinutes ? `PT${x.durationMinutes}M` : '',
      offers: x.price ? { '@type': 'Offer', price: x.price.amount, priceCurrency: x.price.currency, url: x.bookingUrl } : '',
      provider: hotel(graph, x.property, base),
    });
  }
  if (rec.schemaName === 'restaurant') {
    const r = toRestaurant(rec.data, base);
    return clean({
      '@type': 'Restaurant', name: r.name, description: r.summary, image: r.image.src, url: r.bookingUrl, hasMenu: r.menuUrl,
      containedInPlace: hotel(graph, r.property, base),
    });
  }
  if (rec.schemaName === 'offer') {
    const o = toOfferB(rec.data, base);
    return clean({
      '@type': 'Offer', name: o.headline, description: o.body, image: o.image.src, url: o.cta.url, validThrough: o.ends,
      offeredBy: hotel(graph, o.property, base),
    });
  }
  if (rec.schemaName === 'campaign') {
    const c = toCampaign(rec.data, base);
    return clean({ '@type': 'Event', name: c.name, description: c.messaging, image: c.image.src, startDate: c.starts, endDate: c.ends, organizer: { '@id': ORG['@id'] } });
  }
  return null;
}

/** The page's JSON-LD: the main record, then an ItemList of the records it lists. */
export function jsonLd(graph: Graph, base: string, main: string, listed: string[] = [], listName = ''): string {
  const nodes: Node[] = [ORG];
  const node = main ? nodeFor(graph, main, base) : null;
  if (node) nodes.push(node);
  const items = listed.map((p) => nodeFor(graph, p, base)).filter((n): n is Node => Boolean(n));
  if (items.length) nodes.push({ '@type': 'ItemList', name: listName, itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) });
  // </script> can't end the block early
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
