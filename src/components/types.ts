import type { Locale, Tier } from '@/lib/offer';
import type { Graph } from '@/lib/records';

/** What every record page gets from the server: where it reads, and the records it shows. */
export interface PageProps {
  org: string;
  site: string;
  tier: Tier;
  locale: Locale;
  base: string; // the site's origin on this tier, for uploaded images
  root: string; // the graph key of the page's record
  graph: Graph;
}
