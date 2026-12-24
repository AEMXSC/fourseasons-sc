import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LiveRecords from '@/components/journeys/LiveRecords';
import PassionView from '@/components/journeys/PassionView';
import { baseOf, readAll, readIndex, SITE, tierOf, type Search } from '@/lib/journeys/data';
import { jsonLd } from '@/lib/journeys/ld';
import { countLine, passionById, rowsOfPassion } from '@/lib/journeys/passions';
import { byProperty } from '@/lib/journeys/pick';

export const dynamic = 'force-dynamic';

type Params = Promise<{ passion: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = passionById((await params).passion);
  return p ? { title: `${p.name} | Four Seasons Journeys (demo)` } : {};
}

export default async function Passion({ params, searchParams }: { params: Params; searchParams: Search }) {
  const p = passionById((await params).passion);
  if (!p) notFound();
  const tier = tierOf(await searchParams);
  const base = baseOf(tier);
  const index = await readIndex(tier);
  const rows = rowsOfPassion(index, p.id);
  const properties = index.filter((r) => r.schema === 'property').map((r) => r.path);
  const groups = byProperty(rows, properties);
  const graph = await readAll([...rows.map((r) => r.path), ...properties], tier);
  return (
    <LiveRecords org={SITE.org} site={SITE.site} tier={tier} base={base} graph={graph}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph, base, '', rows.map((r) => r.path), p.name) }} />
      <PassionView passion={p.id} count={countLine(rows)} groups={groups} />
    </LiveRecords>
  );
}
