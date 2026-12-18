'use client';

import { useEffect, useState } from 'react';
import { withDraft, type Graph } from '@/lib/records';
import { draftOf, isStudioOrigin } from '@/lib/studio';

/**
 * The records a page shows, with SC Studio's draft applied as the author types. Studio drafts the
 * record it has open, which may be any record on the page (an experience card on a property page),
 * so the draft goes to the record read from the draft's path. Outside a frame, the graph as read.
 */
export default function useStudioGraph(org: string, site: string, initial: Graph): Graph {
  const [graph, setGraph] = useState(initial);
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
  return graph;
}

/** Universal Editor's markers on an element that shows one field (a JSON pointer under data). */
export const field = (prop: string, label: string, type = 'text') => ({
  'data-aue-prop': prop, 'data-aue-type': type, 'data-aue-label': label,
});
