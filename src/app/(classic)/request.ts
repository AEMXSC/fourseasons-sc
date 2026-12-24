import { isRecordPath, splitPath, type Site, type Tier } from '@/lib/offer';

// The Helix 6 site the records come from, unless ?path= names another.
const DEFAULT: Site = { org: process.env.AEM_ORG ?? 'aemxsc', site: process.env.AEM_SITE ?? 'sc-studio-h6' };
const DEFAULT_PATH = '/offers/spring';

export type Search = Promise<Record<string, string | string[] | undefined>>;

/** ?path=/offers/spring, /fr/properties/maui or /{org}/{site}/… &tier=preview|live */
export function request(params: Awaited<Search>, fallbackPath = DEFAULT_PATH) {
  const tier: Tier = params.tier === 'live' ? 'live' : 'preview';
  const asked = typeof params.path === 'string' && isRecordPath(params.path) ? params.path : fallbackPath;
  return { tier, ...splitPath(asked, DEFAULT) };
}
