/**
 * Concept B (Journeys): the site is organised by passion, and each passion has its own colour.
 * The passions are the records' categories: an experience's `category`, and Culinary for the
 * restaurants and the one dining experience. Pure, so it is unit-tested (tests/journeys.test.ts).
 */

export type PassionId = 'wellness' | 'adventure' | 'culinary' | 'culture' | 'leisure';

export interface Passion {
  id: PassionId;
  name: string;
  color: string; // a CSS custom property from journeys.css; white text on it passes AA
}

/** In the order the home page and the navigation show them. */
export const PASSIONS: Passion[] = [
  { id: 'wellness', name: 'Wellness', color: 'var(--color-sea-glass)' },
  { id: 'adventure', name: 'Adventure', color: 'var(--color-dusk)' },
  { id: 'culinary', name: 'Culinary', color: 'var(--color-saffron)' },
  { id: 'culture', name: 'Culture', color: 'var(--color-lacquer)' },
  { id: 'leisure', name: 'Leisure', color: 'var(--color-lagoon)' },
];

const BY_ID = new Map(PASSIONS.map((p) => [p.id, p]));

export const passionById = (id: string): Passion | undefined => BY_ID.get(id as PassionId);

/** The passion a record belongs to, or undefined when it has none (a property, an offer). */
export function passionOf(schema: string, category = ''): Passion | undefined {
  if (schema === 'restaurant' || (schema === 'experience' && category === 'dining')) return BY_ID.get('culinary');
  if (schema !== 'experience') return undefined;
  return category === 'culinary' ? undefined : passionById(category);
}

/** One row of the site's record index (records-index.json, written by the importer). */
export interface IndexRow {
  path: string;
  page: string; // the record's page on the EDS site
  schema: string;
  title: string;
  property: string;
  category: string;
  city: string;
}

/** The index rows of a passion: its experiences, and for Culinary the restaurants too. */
export const rowsOfPassion = (rows: IndexRow[], id: PassionId) => rows.filter((r) => passionOf(r.schema, r.category)?.id === id);

/** `items` grouped by passion, in PASSIONS order, leaving out passions with none. */
export function byPassion<T>(items: T[], passionOfItem: (item: T) => Passion | undefined): [Passion, T[]][] {
  return PASSIONS
    .map((p): [Passion, T[]] => [p, items.filter((item) => passionOfItem(item)?.id === p.id)])
    .filter(([, list]) => list.length > 0);
}

/** "40 experiences in 8 destinations"; Culinary counts restaurants first. */
export function countLine(rows: IndexRow[]): string {
  const n = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;
  const restaurants = rows.filter((r) => r.schema === 'restaurant').length;
  const experiences = rows.length - restaurants;
  const destinations = new Set(rows.map((r) => r.property).filter(Boolean)).size;
  const what = [restaurants && n(restaurants, 'restaurant'), experiences && n(experiences, 'experience')].filter(Boolean).join(' and ');
  return what ? `${what} in ${n(destinations, 'destination')}` : '';
}
