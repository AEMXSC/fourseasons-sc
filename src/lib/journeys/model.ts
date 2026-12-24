/**
 * The aemxsc/fourseasons records as Concept B shows them: the property, experience, restaurant and
 * offer models, with the fields the migration added (price, hours, address…). Missing fields are
 * empty, never invented. Pure, so it is unit-tested (tests/journeys.test.ts).
 */
import { imageOf, refsOf, isRefPath, type Offer, type Tier } from '../offer.ts';
import { toExperience, toProperty, type Experience, type Property } from '../records.ts';

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const url = (v: unknown) => (/^https?:\/\//.test(text(v)) ? text(v) : '');
const texts = (v: unknown) => (Array.isArray(v) ? v.map(text).filter(Boolean) : []);
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {});

export const FOLDERS = {
  properties: 'property', experiences: 'experience', restaurants: 'restaurant', offers: 'offer', campaigns: 'campaign',
} as const;
export type Folder = keyof typeof FOLDERS;
export const isFolder = (v: string): v is Folder => v in FOLDERS;

export interface Price { amount: number; currency: string; unit: string }

export interface ExperienceB extends Experience {
  price: Price | null;
  included: string[];
  whatToBring: string[];
  cancellationPolicy: string;
}

export interface PropertyB extends Property {
  restaurants: string[];
  offers: string[];
  address: string;
  phone: string;
  spaUrl: string;
}

export interface Restaurant {
  name: string;
  kind: string;
  summary: string;
  hours: { label: string; value: string }[];
  menuUrl: string;
  property: string;
  image: Offer['image'];
  bookingUrl: string;
}

export interface OfferB {
  headline: string;
  body: string;
  validity: string;
  ends: string;
  included: string[];
  property: string;
  image: Offer['image'];
  cta: { label: string; url: string };
}

export function toExperienceB(d: Record<string, unknown> = {}, base = ''): ExperienceB {
  const p = obj(d.price);
  const amount = typeof p.amount === 'number' && p.amount > 0 ? p.amount : 0;
  const currency = /^[A-Z]{3}$/.test(text(p.currency)) ? text(p.currency) : '';
  return {
    ...toExperience(d, base),
    price: amount && currency ? { amount, currency, unit: text(p.unit) } : null,
    included: texts(d.included),
    whatToBring: texts(d.whatToBring),
    cancellationPolicy: text(d.cancellationPolicy),
  };
}

export function toPropertyB(d: Record<string, unknown> = {}, base = ''): PropertyB {
  return {
    ...toProperty(d, base),
    restaurants: refsOf(d.restaurants),
    offers: refsOf(d.offers),
    address: text(d.address),
    phone: text(d.phone),
    spaUrl: url(obj(d.spa).url),
  };
}

export function toRestaurant(d: Record<string, unknown> = {}, base = ''): Restaurant {
  const hours = Array.isArray(d.hours) ? d.hours.map(obj).map((h) => ({ label: text(h.label), value: text(h.value) })).filter((h) => h.value) : [];
  return {
    name: text(d.name),
    kind: text(d.kind),
    summary: text(d.summary),
    hours,
    menuUrl: url(d.menuUrl),
    property: isRefPath(d.property) ? d.property : '',
    image: imageOf(d.image, base),
    bookingUrl: url(d.bookingUrl),
  };
}

export function toOfferB(d: Record<string, unknown> = {}, base = ''): OfferB {
  const cta = obj(d.cta);
  return {
    headline: text(d.headline),
    body: text(d.body),
    validity: text(d.validity),
    ends: /^\d{4}-\d{2}-\d{2}$/.test(text(d.ends)) ? text(d.ends) : '',
    included: texts(d.included),
    property: isRefPath(d.property) ? d.property : '',
    image: imageOf(d.image, base),
    cta: { label: text(cta.label), url: url(cta.url) },
  };
}

/** "USD 139 per person", in the record's own currency. */
export function formatPrice(price: Price): string {
  const amount = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(price.amount);
  return [`${price.currency} ${amount}`, price.unit].filter(Boolean).join(' ');
}

/** "90 min". */
export const formatMinutes = (minutes: number | null) => (minutes ? `${minutes} min` : '');

/** A record page in the Journeys app: /journeys/experiences/x, ?tier=preview kept. */
export const hrefOf = (path: string, tier: Tier) => `/journeys${path}${tier === 'preview' ? '?tier=preview' : ''}`;

/** The guest app screen for a record (its property's stay). */
export const appHrefOf = (path: string, tier: Tier) => `/journeys/app${path}${tier === 'preview' ? '?tier=preview' : ''}`;

/** A passion's page, or the home page with no id. */
export const passionHref = (id: string | null, tier: Tier) => `/journeys${id ? `/passions/${id}` : ''}${tier === 'preview' ? '?tier=preview' : ''}`;

/** A display rendition of a site image (the media service), or the URL as is when hosted elsewhere. */
export function rendition(src: string, width: number): string {
  if (!src) return '';
  if (!/^https:\/\/[^/]+\.aem\.(page|live)\//.test(src)) return src;
  return `${src.split('?')[0]}?width=${width}&format=webply&optimize=medium`;
}

/** The SC Studio and Live Preview marks on an element that shows a record. */
export const recordMarks = (path: string) => ({ 'data-content-path': path, 'data-sc-path': path });

/**
 * The marks on an element that shows one field (`cta/label` is a JSON pointer under data).
 * `edit: false` for a value shown formatted (a price, a date): it can be selected, not typed over.
 */
export function fieldMarks(pointer: string, label: string, { type = 'text', edit = true } = {}) {
  return {
    'data-sc-pointer': `/${pointer}`,
    'data-sc-label': label,
    ...(edit ? {} : { 'data-sc-edit': 'false' }),
    'data-aue-prop': pointer,
    'data-aue-type': type,
    'data-aue-label': label,
  };
}
