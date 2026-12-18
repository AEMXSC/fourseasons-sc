/**
 * The Global Wellness Journey records (the `property`, `experience` and `campaign` models on the
 * Helix 6 site) as the pages show them, and the record graph the pages share. Pure, so it is
 * unit-tested (tests/records.test.ts). References are record paths; the server reads the linked
 * records (lib/load.ts) and every page looks them up here.
 */
import { imageOf, refsOf, isRefPath, type Locale, type Offer } from './offer.ts';

/** One record as read: the path it was read from (a /fr copy, or the source), its model and fields. */
export interface Rec {
  path: string;
  schemaName: string;
  data: Record<string, unknown>;
}

/** The records a page shows, by the path the references use (the source path, without /fr). */
export type Graph = Record<string, Rec>;

export interface Property {
  name: string;
  region: string;
  city: string;
  country: string;
  summary: string;
  amenities: string[];
  image: Offer['image'];
  experiences: string[];
  bookingUrl: string;
}

export interface Experience {
  title: string;
  category: string;
  durationMinutes: number | null;
  schedule: string;
  summary: string;
  property: string;
  image: Offer['image'];
  bookingUrl: string;
}

export interface Campaign {
  name: string;
  messaging: string;
  properties: string[];
  featuredOffers: string[];
  starts: string;
  ends: string;
  image: Offer['image'];
}

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const url = (v: unknown) => (/^https?:\/\//.test(text(v)) ? text(v) : '');
const date = (v: unknown) => (/^\d{4}-\d{2}-\d{2}$/.test(text(v)) ? text(v) : '');
const texts = (v: unknown) => (Array.isArray(v) ? v.map(text).filter(Boolean) : []);
const ref = (v: unknown) => (isRefPath(v) ? v : '');

export function toProperty(d: Record<string, unknown> = {}, base = ''): Property {
  return {
    name: text(d.name),
    region: text(d.region),
    city: text(d.city),
    country: text(d.country),
    summary: text(d.summary),
    amenities: texts(d.amenities),
    image: imageOf(d.image, base),
    experiences: refsOf(d.experiences),
    bookingUrl: url(d.bookingUrl),
  };
}

export function toExperience(d: Record<string, unknown> = {}, base = ''): Experience {
  const minutes = d.durationMinutes;
  return {
    title: text(d.title),
    category: text(d.category),
    durationMinutes: Number.isInteger(minutes) && (minutes as number) > 0 ? minutes as number : null,
    schedule: text(d.schedule),
    summary: text(d.summary),
    property: ref(d.property),
    image: imageOf(d.image, base),
    bookingUrl: url(d.bookingUrl),
  };
}

export function toCampaign(d: Record<string, unknown> = {}, base = ''): Campaign {
  return {
    name: text(d.name),
    messaging: text(d.messaging),
    properties: refsOf(d.properties),
    featuredOffers: refsOf(d.featuredOffers),
    starts: date(d.starts),
    ends: date(d.ends),
    image: imageOf(d.image, base),
  };
}

/** "90 min": the same in both of the site's languages. */
export const formatDuration = (minutes: number) => `${minutes} min`;

/** The record paths a record links to: every reference field, in field order. */
export function refsIn(data: Record<string, unknown>): string[] {
  return Object.values(data).flatMap((v) => (Array.isArray(v) ? v.filter(isRefPath) : isRefPath(v) ? [v] : []));
}

/** Where to read a linked record for a page in `locale`: its copy there first, then the source. */
export const candidatesFor = (refPath: string, locale: Locale) => (locale === 'fr' ? [`/fr${refPath}`, refPath] : [refPath]);

/** The source path of a record path: /fr/experiences/x → /experiences/x. */
export const sourcePath = (path: string) => path.replace(/^\/[a-z]{2}(?=\/)/, '');

/** The linked records of `refs` that were read, in order, each with its record. */
export function linked(graph: Graph, refs: string[], schemaName?: string): Rec[] {
  return refs.map((r) => graph[r]).filter((r): r is Rec => Boolean(r) && (!schemaName || r.schemaName === schemaName));
}

/** The graph with a Studio draft applied to the record read from `path`; unchanged when no record matches. */
export function withDraft(graph: Graph, path: string, data: Record<string, unknown>): Graph {
  const key = Object.keys(graph).find((k) => graph[k].path === path);
  return key ? { ...graph, [key]: { ...graph[key], data } } : graph;
}
