import type { Metadata } from 'next';
import OfferPage from '@/components/OfferPage';
import { isRecordPath, localeOf, recordUrl, siteBase, splitPath, type Site, type Tier } from '@/lib/offer';

export const dynamic = 'force-dynamic';

// The Helix 6 site the offers come from, unless ?path= names another.
const DEFAULT: Site = { org: process.env.AEM_ORG ?? 'aemxsc', site: process.env.AEM_SITE ?? 'sc-studio-h6' };
const DEFAULT_PATH = '/offers/spring';

type Search = Promise<Record<string, string | string[] | undefined>>;

// ?path=/offers/spring, /fr/offers/spring or /{org}/{site}/offers/spring &tier=preview|live
function request(params: Awaited<Search>) {
  const tier: Tier = params.tier === 'live' ? 'live' : 'preview';
  const asked = typeof params.path === 'string' && isRecordPath(params.path) ? params.path : DEFAULT_PATH;
  return { tier, ...splitPath(asked, DEFAULT) };
}

/**
 * Read server-side: aem.page and aem.live send no CORS headers for a record's JSON, so a browser
 * can't read it from another origin.
 */
async function readRecord({ org, site }: Site, path: string, tier: Tier): Promise<Record<string, unknown> | null> {
  try {
    const resp = await fetch(recordUrl(org, site, path, tier), { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!resp.ok) return null; // 404: not previewed (or published) yet
    const json = await resp.json() as { data?: Record<string, unknown> };
    return json.data ?? null;
  } catch (error) {
    console.error('offer: record unavailable', path, error);
    return null;
  }
}

// the site the record lives in, for SC Studio's bridge
export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { org, site } = request(await searchParams);
  return { other: { 'sc:site': `${org}/${site}` } };
}

export default async function Page({ searchParams }: { searchParams: Search }) {
  const { tier, org, site, path } = request(await searchParams);
  const data = await readRecord({ org, site }, path, tier);
  return (
    <OfferPage org={org} site={site} path={path} tier={tier} locale={localeOf(path)} base={siteBase(org, site, tier)} initial={data} />
  );
}
