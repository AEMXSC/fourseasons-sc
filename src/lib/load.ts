import 'server-only';
/**
 * Reads a record and the records it links to, server-side: aem.page and aem.live send no CORS
 * headers for a record's JSON, so a browser can't read it from another origin. A French page reads
 * each linked record's French copy first and falls back to the source, as Experience Workspace's
 * locations do (a location uses its source until it has its own copy).
 */
import { recordUrl, type Locale, type Site, type Tier } from './offer';
import { candidatesFor, refsIn, sourcePath, type Graph, type Rec } from './records';

const MAX_RECORDS = 30;

/** One record as stored, or null when it isn't on the tier (not previewed or published yet). */
export async function readRecord({ org, site }: Site, path: string, tier: Tier): Promise<Rec | null> {
  try {
    const resp = await fetch(recordUrl(org, site, path, tier), { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!resp.ok) return null;
    const json = await resp.json() as { metadata?: { schemaName?: unknown }; data?: unknown };
    if (!json.data || typeof json.data !== 'object' || Array.isArray(json.data)) return null;
    const schemaName = typeof json.metadata?.schemaName === 'string' ? json.metadata.schemaName : '';
    return { path, schemaName, data: json.data as Record<string, unknown> };
  } catch (error) {
    console.error('record unavailable', path, error);
    return null;
  }
}

async function readLinked(site: Site, refPath: string, tier: Tier, locale: Locale): Promise<Rec | null> {
  for (const path of candidatesFor(refPath, locale)) {
    const rec = await readRecord(site, path, tier);
    if (rec) return rec;
  }
  return null;
}

/** loadGraph for a linked record (a reference's source path), from its copy in `locale` first. */
export async function loadLinkedGraph(site: Site, refPath: string, tier: Tier, locale: Locale) {
  for (const path of candidatesFor(refPath, locale)) {
    const loaded = await loadGraph(site, path, tier, locale);
    if (loaded.graph[loaded.root]) return loaded;
  }
  return { root: refPath, graph: {} };
}

/**
 * The root record and everything it links to, up to `depth` links away (campaign → property →
 * experience is two), each record read once, at most 30.
 */
export async function loadGraph(site: Site, rootPath: string, tier: Tier, locale: Locale, depth = 2): Promise<{ root: string; graph: Graph }> {
  const root = sourcePath(rootPath);
  const graph: Graph = {};
  const rootRec = await readRecord(site, rootPath, tier);
  if (!rootRec) return { root, graph };
  graph[root] = rootRec;
  let frontier = [rootRec];
  for (let level = 0; level < depth && frontier.length; level += 1) {
    const next = [...new Set(frontier.flatMap((r) => refsIn(r.data)))]
      .filter((p) => !(p in graph))
      .slice(0, Math.max(0, MAX_RECORDS - Object.keys(graph).length));
    const recs = await Promise.all(next.map((p) => readLinked(site, p, tier, locale)));
    frontier = [];
    next.forEach((p, i) => {
      const rec = recs[i];
      if (rec) { graph[p] = rec; frontier.push(rec); }
    });
  }
  return { root, graph };
}
