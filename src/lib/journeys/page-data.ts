import 'server-only';
/**
 * What each record page reads: the record, the records it shows, and the related ones. A record
 * not on the tier is a 404 on the published site; on the preview tier the page renders empty, so
 * an editor's Live Preview can fill it before the record is first previewed.
 */
import type { Tier } from '../offer';
import { toCampaign, type Graph } from '../records';
import { readAll, readIndex } from './data';
import { FOLDERS, toExperienceB, toOfferB, toPropertyB, toRestaurant, type Folder } from './model';
import { passionOf } from './passions';
import { relatedOf } from './pick';

export interface RecordPage { path: string; graph: Graph; related: string[]; property: string }

export async function loadRecordPage(folder: Folder, slug: string, tier: Tier): Promise<RecordPage | null> {
  const path = `/${folder}/${slug}`;
  const schema = FOLDERS[folder];
  const index = await readIndex(tier);
  const properties = index.filter((r) => r.schema === 'property').map((r) => r.path);
  const first = await readAll([path], tier);
  const rec = first[path];
  if (!rec && tier === 'live') return null;
  const data = rec?.data ?? {};
  let related: string[] = [];
  let shown: string[] = [];
  let property = '';
  if (schema === 'property') {
    const p = toPropertyB(data);
    property = path;
    shown = [...p.experiences, ...p.restaurants, ...p.offers];
  } else if (schema === 'experience') {
    const x = toExperienceB(data);
    property = x.property;
    const passion = passionOf('experience', x.category)?.id;
    related = relatedOf(index.filter((r) => passion && passionOf(r.schema, r.category)?.id === passion), path, property);
  } else if (schema === 'restaurant') {
    property = toRestaurant(data).property;
    related = index.filter((r) => r.schema === 'restaurant' && r.property === property && r.path !== path).map((r) => r.path).slice(0, 6);
  } else if (schema === 'offer') {
    property = toOfferB(data).property;
    related = index.filter((r) => r.schema === 'offer' && r.property === property && r.path !== path).map((r) => r.path).slice(0, 6);
  } else if (schema === 'campaign') {
    const c = toCampaign(data);
    related = index.filter((r) => r.schema === 'experience' && r.category === 'wellness' && c.properties.includes(r.property)).map((r) => r.path);
    shown = [...c.featuredOffers, ...c.properties];
  }
  const graph: Graph = { ...first, ...await readAll([...shown, ...related, ...properties], tier) };
  if (!rec) graph[path] = { path, schemaName: schema, data: {} };
  return { path, graph, related, property };
}

/** The page title and description from a record. */
export function describe(graph: Graph, path: string): { title: string; description: string } {
  const rec = graph[path];
  const d = rec?.data ?? {};
  const s = (v: unknown) => (typeof v === 'string' ? v : '');
  const title = s(d.title) || s(d.name) || s(d.headline);
  return { title, description: s(d.summary) || s(d.messaging) || s(d.body) };
}
