import 'server-only';
/**
 * Server-side reads for the Journeys app, from the aemxsc/fourseasons site on Helix 6: the record
 * index (records-index.json) and the records themselves (<path>.json), as any front end reads
 * them. aem.page is the preview tier, aem.live the published one.
 */
import { cache } from 'react';
import { readRecord } from '../load';
import { siteBase, type Site, type Tier } from '../offer';
import type { Graph } from '../records';
import type { IndexRow } from './passions';

export const SITE: Site = { org: process.env.JOURNEYS_ORG ?? 'aemxsc', site: process.env.JOURNEYS_SITE ?? 'fourseasons' };

export type Search = Promise<Record<string, string | string[] | undefined>>;

/** Published content by default; ?tier=preview for the editors' previews. */
export const tierOf = (params: Awaited<Search>): Tier => (params.tier === 'preview' ? 'preview' : 'live');

export const baseOf = (tier: Tier) => siteBase(SITE.org, SITE.site, tier);

const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** Every record on the tier, one row each; [] when the index can't be read. Read once per request. */
export const readIndex = cache(async (tier: Tier): Promise<IndexRow[]> => {
  try {
    const resp = await fetch(`${baseOf(tier)}/records-index.json?limit=2000`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!resp.ok) throw new Error(`records-index ${resp.status}`);
    const json = await resp.json() as { data?: Record<string, unknown>[] };
    return (json.data ?? []).map((r) => ({
      path: str(r.path), page: str(r.page), schema: str(r.schema), title: str(r.title),
      property: str(r.property), category: str(r.category), city: str(r.city),
    })).filter((r) => r.path);
  } catch (error) {
    console.error('record index unavailable', error);
    return [];
  }
});

/** One record, read once per request (the page and its metadata both ask). */
const readOne = cache((path: string, tier: Tier) => readRecord(SITE, path, tier));

/** The records at `paths`, read in parallel (twelve at a time); the ones not on the tier are left out. */
export async function readAll(paths: string[], tier: Tier): Promise<Graph> {
  const todo = [...new Set(paths.filter(Boolean))];
  const graph: Graph = {};
  let next = 0;
  const worker = async () => {
    while (next < todo.length) {
      const path = todo[next];
      next += 1;
      const rec = await readOne(path, tier);
      if (rec) graph[path] = rec;
    }
  };
  await Promise.all(Array.from({ length: Math.min(12, todo.length) }, worker));
  return graph;
}
