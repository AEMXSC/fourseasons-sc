import HomeView, { type Panel } from '@/components/journeys/HomeView';
import LiveRecords from '@/components/journeys/LiveRecords';
import { baseOf, readAll, readIndex, SITE, tierOf, type Search } from '@/lib/journeys/data';
import { jsonLd } from '@/lib/journeys/ld';
import { countLine, PASSIONS, rowsOfPassion } from '@/lib/journeys/passions';
import { featureOf } from '@/lib/journeys/pick';
import { toCampaign } from '@/lib/records';

export const dynamic = 'force-dynamic';

export default async function Home({ searchParams }: { searchParams: Search }) {
  const tier = tierOf(await searchParams);
  const base = baseOf(tier);
  const index = await readIndex(tier);
  const campaign = index.find((r) => r.schema === 'campaign')?.path ?? '';
  const camp = toCampaign((await readAll([campaign], tier))[campaign]?.data);
  const journey = index.filter((r) => r.schema === 'experience' && r.category === 'wellness' && camp.properties.includes(r.property)).map((r) => r.path);
  const panels: Panel[] = PASSIONS.map((p) => {
    const rows = rowsOfPassion(index, p.id);
    return { passion: p.id, feature: p.id === 'wellness' && campaign ? campaign : featureOf(rows), count: countLine(rows) };
  });
  const properties = index.filter((r) => r.schema === 'property').map((r) => r.path);
  const offer = camp.featuredOffers[0] ?? '';
  const graph = await readAll([campaign, ...panels.map((p) => p.feature), ...journey, offer, ...properties], tier);
  return (
    <LiveRecords org={SITE.org} site={SITE.site} tier={tier} base={base} graph={graph}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph, base, campaign, journey, camp.name) }} />
      <HomeView campaign={campaign} panels={panels} journey={journey} offer={offer} properties={properties} />
    </LiveRecords>
  );
}
