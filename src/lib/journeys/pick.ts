/**
 * Which records a Journeys page lists, from the record index. Pure, so it is unit-tested
 * (tests/journeys.test.ts).
 */
import type { IndexRow } from './passions.ts';

// The demo's hero destinations come first where a page features one record.
const HERO = ['/properties/maui', '/properties/paris', '/properties/tokyo'];

/** The record a passion panel shows: one at a hero destination if there is one. */
export function featureOf(rows: IndexRow[]): string {
  for (const property of HERO) {
    const row = rows.find((r) => r.property === property);
    if (row) return row.path;
  }
  return rows[0]?.path ?? '';
}

/** `rows` grouped by property, in the order of `properties`; properties with none are left out. */
export function byProperty(rows: IndexRow[], properties: string[]): { property: string; items: string[] }[] {
  return properties
    .map((property) => ({ property, items: rows.filter((r) => r.property === property).map((r) => r.path) }))
    .filter((g) => g.items.length > 0);
}

/**
 * Up to `n` of `rows` other than `self`, taking one per property in turn so the list travels:
 * other destinations first, then the same one.
 */
export function relatedOf(rows: IndexRow[], self: string, ownProperty: string, n = 6): string[] {
  const others = rows.filter((r) => r.path !== self);
  const queues = new Map<string, string[]>();
  for (const r of [...others.filter((r) => r.property !== ownProperty), ...others.filter((r) => r.property === ownProperty)]) {
    queues.set(r.property, [...(queues.get(r.property) ?? []), r.path]);
  }
  const picked: string[] = [];
  while (picked.length < n && [...queues.values()].some((q) => q.length)) {
    for (const q of queues.values()) {
      const next = q.shift();
      if (next && picked.length < n) picked.push(next);
    }
  }
  return picked;
}
