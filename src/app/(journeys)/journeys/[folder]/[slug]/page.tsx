import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExperienceView, RestaurantView } from '@/components/journeys/DetailViews';
import LiveRecords from '@/components/journeys/LiveRecords';
import PropertyView from '@/components/journeys/PropertyView';
import { CampaignView, OfferView } from '@/components/journeys/RecordViews';
import { baseOf, SITE, tierOf, type Search } from '@/lib/journeys/data';
import { jsonLd } from '@/lib/journeys/ld';
import { FOLDERS, isFolder } from '@/lib/journeys/model';
import { describe, loadRecordPage } from '@/lib/journeys/page-data';

export const dynamic = 'force-dynamic';

type Params = Promise<{ folder: string; slug: string }>;

const SLUG = /^[a-z0-9][a-z0-9-]{0,120}$/;

async function load(params: Params, searchParams: Search) {
  const { folder, slug } = await params;
  if (!isFolder(folder) || !SLUG.test(slug)) return null;
  const tier = tierOf(await searchParams);
  const page = await loadRecordPage(folder, slug, tier);
  return page && { ...page, folder, tier, base: baseOf(tier) };
}

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: Search }): Promise<Metadata> {
  const page = await load(params, searchParams);
  if (!page) return {};
  const { title, description } = describe(page.graph, page.path);
  return { title: `${title || 'Record'} | Four Seasons Journeys (demo)`, description };
}

/** /journeys{record path}: a record's page, chosen by its model. Live Preview opens the same URL. */
export default async function RecordPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const page = await load(params, searchParams);
  if (!page) notFound();
  const { path, graph, related, folder, tier, base } = page;
  const schema = FOLDERS[folder];
  return (
    <LiveRecords org={SITE.org} site={SITE.site} tier={tier} base={base} graph={graph}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph, base, path, related) }} />
      {schema === 'property' && <PropertyView path={path} />}
      {schema === 'experience' && <ExperienceView path={path} related={related} />}
      {schema === 'restaurant' && <RestaurantView path={path} related={related} />}
      {schema === 'offer' && <OfferView path={path} related={related} />}
      {schema === 'campaign' && <CampaignView path={path} journey={related} />}
    </LiveRecords>
  );
}
