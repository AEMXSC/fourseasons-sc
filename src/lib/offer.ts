/**
 * A hotel offer record (the `offer` model on the Helix 6 site) as the page shows it. Pure, so it
 * is unit-tested (tests/offer.test.ts). The record is AEM structured content saved as JSON:
 * { metadata, data } at <path>.json on aem.page (preview) and aem.live (published).
 */

export type Tier = 'preview' | 'live';
export type Locale = 'en' | 'fr';

export interface Offer {
  headline: string;
  body: string;
  image: { src: string; alt: string };
  ends: string; // ISO date, or ''
  minimumStay: number | null; // nights
  included: string[];
  cta: { label: string; url: string };
}

/** A record path the app may read: /offers/spring, /fr/offers/spring. No extension, no `..`. */
export const isRecordPath = (path: string) => /^(\/[a-z0-9][a-z0-9-]*){1,8}$/.test(path);

export interface Site { org: string; site: string }

// an AEM org or site name: it goes into the record URL, so nothing else gets through
const NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;
// an offer record lives under /offers, or under a language folder (/fr/offers)
const OFFER = /^(\/[a-z]{2})?\/offers(\/|$)/;

/**
 * ?path= as SC Studio fills it: a record path in the default site, or /{org}/{site}{path} to read
 * another site. The prefix is taken only when what follows is an offer path, so /fr/offers/x
 * stays a French record in the default site.
 */
export function splitPath(path: string, fallback: Site): Site & { path: string } {
  const [, org = '', site = '', ...rest] = path.split('/');
  const record = `/${rest.join('/')}`;
  return NAME.test(org) && NAME.test(site) && OFFER.test(record) ? { org, site, path: record } : { ...fallback, path };
}

/** The site's French copies live under /fr (its `locations` sheet); everything else is English. */
export const localeOf = (path: string): Locale => (/^\/fr(\/|$)/.test(path) ? 'fr' : 'en');

/** Where a site serves its pages and records on a tier. */
export const siteBase = (org: string, site: string, tier: Tier) => `https://main--${site}--${org}.aem.${tier === 'live' ? 'live' : 'page'}`;

export const recordUrl = (org: string, site: string, path: string, tier: Tier) => `${siteBase(org, site, tier)}${path}.json`;

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

/** An image field: the standard Image ({ src, alt }) or a URL; an uploaded one (./media_…) is served by the site. */
function imageOf(value: unknown, base: string): Offer['image'] {
  const img = (value && typeof value === 'object' ? value : { src: value }) as { src?: unknown; alt?: unknown };
  let src = text(img.src);
  if (src.startsWith('./')) src = `${base}${src.slice(1)}`;
  return { src: src.startsWith('https://') ? src : '', alt: text(img.alt) };
}

/** The offer in a record's data; missing fields are empty, never invented. */
export function toOffer(data: Record<string, unknown> | null | undefined, base: string): Offer {
  const d = data ?? {};
  const cta = (d.cta && typeof d.cta === 'object' ? d.cta : {}) as { label?: unknown; url?: unknown };
  const url = text(cta.url);
  return {
    headline: text(d.headline),
    body: text(d.body),
    image: imageOf(d.image, base),
    ends: /^\d{4}-\d{2}-\d{2}$/.test(text(d.ends)) ? text(d.ends) : '',
    minimumStay: Number.isInteger(d.minimumStay) && (d.minimumStay as number) > 0 ? d.minimumStay as number : null,
    included: Array.isArray(d.included) ? d.included.map(text).filter(Boolean) : [],
    cta: { label: text(cta.label), url: /^https?:\/\//.test(url) ? url : '' },
  };
}

/** "2 nights" / "2 nuits", as the Minimum Stay row reads. */
export const formatNights = (n: number, locale: Locale) => (locale === 'fr' ? `${n} nuit${n > 1 ? 's' : ''}` : `${n} night${n > 1 ? 's' : ''}`);

/** "May 31 2027", as Four Seasons writes dates on its offer pages; "31 mai 2027" in French. */
export function formatDate(iso: string, locale: Locale): string {
  if (!iso) return '';
  const parts = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-CA' : 'en-US', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).formatToParts(new Date(`${iso}T00:00:00Z`));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const month = get('month').replace(/\.$/, '');
  return locale === 'fr' ? `${get('day')} ${month} ${get('year')}` : `${month} ${get('day')} ${get('year')}`;
}
