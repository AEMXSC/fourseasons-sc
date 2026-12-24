'use client';

/**
 * The records a Journeys page shows, kept current while an author edits one of them:
 * - SC Studio frames the page and posts { type: 'structured-content', … } drafts (lib/studio.ts).
 * - Experience Workspace Live Preview frames it and sends records through its SDK, which also
 *   gives click-to-select on the marked fields (data-sc-path, data-sc-pointer).
 * Either way the draft replaces the record read from that path, so every card showing it updates.
 * Outside a frame, nothing loads and the page is the server's.
 */
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Tier } from '@/lib/offer';
import type { Graph } from '@/lib/records';
import { withDraft } from '@/lib/records';
import { draftOf, isStudioOrigin } from '@/lib/studio';

const Records = createContext<Graph>({});
const Where = createContext<{ tier: Tier; base: string }>({ tier: 'live', base: '' });

/** The page's records, with any draft applied. */
export const useRecords = () => useContext(Records);

/** The tier the page reads, and the site's origin on it (for uploaded images). */
export const useWhere = () => useContext(Where);

// The Live Preview SDK: on da.live once da-nx #1174 ships, until then on its branch.
const SDKS = ['https://da.live/nx/public/sc-preview/v1/index.js', 'https://sclive--da-nx--adobe.aem.live/nx/public/sc-preview/v1/index.js'];
const HOSTS = ['https://da.live', 'https://sclive--da-live--adobe.aem.live', 'https://main--aem-apps--adobe-rnd.aem.page', 'https://scpreview--aem-apps--adobe-rnd.aem.page'];

interface Preview {
  onRecord(callback: (data: unknown, record: { path: string }) => unknown): () => void;
  enableSelection(): () => void;
  close(): void;
}
interface Sdk { connect(options: { hosts: string[] }): Promise<Preview | null> }

// A runtime import of a URL the bundler must leave alone.
const importUrl = new Function('url', 'return import(url)') as (url: string) => Promise<Sdk>;

async function loadSdk(): Promise<Sdk | null> {
  for (const url of SDKS) {
    try {
      return await importUrl(url);
    } catch {
      // not deployed there: try the next
    }
  }
  return null;
}

const nextPaint = () => new Promise<void>((resolve) => { requestAnimationFrame(() => resolve()); });

interface Props { org: string; site: string; tier: Tier; base: string; graph: Graph; children: React.ReactNode }

export default function LiveRecords({ org, site, tier, base, graph: initial, children }: Props) {
  const [graph, setGraph] = useState(initial);
  const shown = useRef(initial);
  useEffect(() => { setGraph(initial); }, [initial]);
  useEffect(() => { shown.current = graph; }, [graph]);

  // SC Studio
  useEffect(() => {
    if (window.parent === window) return undefined;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== window.parent || !isStudioOrigin(e.origin, window.location.origin)) return;
      const draft = draftOf(e.data, org, site);
      if (draft) setGraph((g) => withDraft(g, draft.path, draft.data));
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'structured-content-ready' }, '*'); // carries no data
    return () => window.removeEventListener('message', onMessage);
  }, [org, site]);

  // Experience Workspace Live Preview
  useEffect(() => {
    if (window.parent === window) return undefined;
    let preview: Preview | null = null;
    let gone = false;
    (async () => {
      const sdk = await loadSdk();
      preview = await sdk?.connect({ hosts: HOSTS }).catch(() => null) ?? null;
      if (!preview) return;
      if (gone) { preview.close(); return; }
      preview.onRecord(async (data, record) => {
        const path = record?.path ?? '';
        const onPage = Object.values(shown.current).some((r) => r.path === path);
        if (!onPage || !data || typeof data !== 'object' || Array.isArray(data)) throw new Error('This page does not show that record');
        setGraph((g) => withDraft(g, path, data as Record<string, unknown>));
        await nextPaint();
      });
      preview.enableSelection();
    })().catch((error) => console.error('Live Preview unavailable', error));
    return () => { gone = true; preview?.close(); };
  }, []);

  const where = useMemo(() => ({ tier, base }), [tier, base]);
  return <Where.Provider value={where}><Records.Provider value={graph}>{children}</Records.Provider></Where.Provider>;
}
