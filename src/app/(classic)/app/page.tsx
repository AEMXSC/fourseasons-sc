import type { Metadata } from 'next';
import AppScreen from '@/components/AppScreen';
import { loadGraph, loadLinkedGraph } from '@/lib/load';
import { localeOf, siteBase } from '@/lib/offer';
import { toExperience } from '@/lib/records';
import { request, type Search } from '../request';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { org, site } = request(await searchParams, '/properties/maui');
  return { title: 'Guest app | Four Seasons (demo)', other: { 'sc:site': `${org}/${site}` } };
}

/** The guest app's screen for a property; ?path= may also name one of its experiences. */
export default async function GuestApp({ searchParams }: { searchParams: Search }) {
  const { tier, org, site, path } = request(await searchParams, '/properties/maui');
  const locale = localeOf(path);
  let { root, graph } = await loadGraph({ org, site }, path, tier, locale);
  const parent = graph[root]?.schemaName === 'experience' ? toExperience(graph[root].data).property : '';
  if (parent) ({ root, graph } = await loadLinkedGraph({ org, site }, parent, tier, locale));
  return <AppScreen org={org} site={site} tier={tier} locale={locale} base={siteBase(org, site, tier)} root={root} graph={graph} />;
}
