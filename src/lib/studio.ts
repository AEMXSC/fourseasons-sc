/**
 * Live drafts from SC Studio (AEMXSC/sc-studio): on the Draft view Studio frames this app and, once
 * the app says it's ready, posts { type: 'structured-content', org, site, path, data } as the
 * author types. Same messages as wknd-next and the Frescopa kiosk. Pure, so it is unit-tested.
 */

// SC Studio's frame on any branch (preview.da.live), or its code on aem.page/aem.live: from
// AEMXSC/sc-studio, or from adobe-rnd/aem-apps, where it is moving (aem-apps PR #102).
const STUDIO = /^https:\/\/[a-z0-9-]+--(sc-studio--aemxsc|aem-apps--adobe-rnd)\.(preview\.da\.live|aem\.(page|live))$/;
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

/** Studio's origins, or local Studio when this app runs locally too. */
export const isStudioOrigin = (origin: string, self: string) => STUDIO.test(origin) || (LOCAL.test(self) && LOCAL.test(origin));

/** Studio's draft of any record in this site, with its path, else null. A page applies it to the record it read from that path. */
export function draftOf(message: unknown, org: string, site: string): { path: string; data: Record<string, unknown> } | null {
  const m = message as { type?: unknown; org?: unknown; site?: unknown; path?: unknown; data?: unknown } | null;
  if (m?.type !== 'structured-content' || m.org !== org || m.site !== site || typeof m.path !== 'string') return null;
  if (!m.data || typeof m.data !== 'object' || Array.isArray(m.data)) return null;
  return { path: m.path, data: m.data as Record<string, unknown> };
}
