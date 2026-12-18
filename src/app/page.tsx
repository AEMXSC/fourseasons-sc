import type { Metadata } from 'next';
import CampaignPage from '@/components/CampaignPage';
import ExperiencePage from '@/components/ExperiencePage';
import OfferPage from '@/components/OfferPage';
import PropertyPage from '@/components/PropertyPage';
import { loadGraph, loadLinkedGraph } from '@/lib/load';
import { localeOf, siteBase } from '@/lib/offer';
import { toExperience } from '@/lib/records';
import { request, type Search } from './request';

export const dynamic = 'force-dynamic';

// the site the record lives in, for SC Studio's bridge
export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { org, site } = request(await searchParams);
  return { other: { 'sc:site': `${org}/${site}` } };
}

/**
 * ?path= names a record; the page is chosen by its model. &view=property on an experience shows
 * the property page it appears on (SC Studio's "Website · property page" channel for experiences).
 */
export default async function Page({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const { tier, org, site, path } = request(params);
  const locale = localeOf(path);
  let { root, graph } = await loadGraph({ org, site }, path, tier, locale);
  const parent = graph[root]?.schemaName === 'experience' && params.view === 'property' ? toExperience(graph[root].data).property : '';
  if (parent) ({ root, graph } = await loadLinkedGraph({ org, site }, parent, tier, locale));
  const props = { org, site, tier, locale, base: siteBase(org, site, tier), root, graph };
  switch (graph[root]?.schemaName) {
    case 'property': return <PropertyPage {...props} />;
    case 'experience': return <ExperiencePage {...props} />;
    case 'campaign': return <CampaignPage {...props} />;
    default: return <OfferPage {...props} />; // offers, and a record not on this tier yet
  }
}
