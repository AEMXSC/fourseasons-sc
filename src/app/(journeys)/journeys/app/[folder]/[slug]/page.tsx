import { notFound } from 'next/navigation';
import AppView from '@/components/journeys/AppView';
import LiveRecords from '@/components/journeys/LiveRecords';
import { baseOf, SITE, tierOf, type Search } from '@/lib/journeys/data';
import { isFolder } from '@/lib/journeys/model';
import { loadRecordPage } from '@/lib/journeys/page-data';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Four Seasons app, web version (demo)' };

type Params = Promise<{ folder: string; slug: string }>;

/**
 * /journeys/app{record path}: the guest app's stay screen for a property, or for the property of
 * an experience, restaurant or offer (that record is highlighted).
 */
export default async function AppPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { folder, slug } = await params;
  if (!isFolder(folder) || folder === 'campaigns' || !/^[a-z0-9][a-z0-9-]{0,120}$/.test(slug)) notFound();
  const tier = tierOf(await searchParams);
  const focus = await loadRecordPage(folder, slug, tier);
  if (!focus?.property) notFound();
  const page = folder === 'properties' ? focus : await loadRecordPage('properties', focus.property.split('/').pop() ?? '', tier);
  if (!page) notFound();
  return (
    <LiveRecords org={SITE.org} site={SITE.site} tier={tier} base={baseOf(tier)} graph={{ ...page.graph, ...focus.graph }}>
      <AppView property={page.path} focus={focus.path} />
    </LiveRecords>
  );
}
