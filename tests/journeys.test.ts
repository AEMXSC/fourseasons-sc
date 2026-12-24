import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  byPassion, countLine, passionOf, rowsOfPassion, PASSIONS, type IndexRow,
} from '../src/lib/journeys/passions.ts';
import {
  fieldMarks, formatPrice, hrefOf, rendition, toExperienceB, toRestaurant,
} from '../src/lib/journeys/model.ts';
import { byProperty, featureOf, placeLabels, relatedOf } from '../src/lib/journeys/pick.ts';

const row = (path: string, schema: string, property: string, category = ''): IndexRow => ({
  path, page: '', schema, title: '', property, category, city: '',
});

test('five passions, each its own colour; restaurants and dining experiences are Culinary', () => {
  assert.deepEqual(PASSIONS.map((p) => p.id), ['wellness', 'adventure', 'culinary', 'culture', 'leisure']);
  assert.equal(new Set(PASSIONS.map((p) => p.color)).size, 5);
  assert.equal(passionOf('restaurant')?.id, 'culinary');
  assert.equal(passionOf('experience', 'dining')?.id, 'culinary');
  assert.equal(passionOf('experience', 'culture')?.id, 'culture');
  assert.equal(passionOf('experience', 'family'), undefined);
  assert.equal(passionOf('property'), undefined);
  assert.equal(passionOf('offer', 'wellness'), undefined);
});

test('a passion counts what the index has, Culinary restaurants first', () => {
  const rows = [
    row('/restaurants/a', 'restaurant', '/properties/maui'),
    row('/restaurants/b', 'restaurant', '/properties/paris'),
    row('/experiences/c', 'experience', '/properties/maui', 'dining'),
    row('/experiences/d', 'experience', '/properties/maui', 'wellness'),
  ];
  assert.equal(countLine(rowsOfPassion(rows, 'culinary')), '2 restaurants and 1 experience in 2 destinations');
  assert.equal(countLine(rowsOfPassion(rows, 'wellness')), '1 experience in 1 destination');
  assert.equal(countLine([]), '');
});

test('groups keep passion order and leave out empty passions', () => {
  const groups = byPassion(['leisure', 'wellness', 'leisure'], (c) => passionOf('experience', c));
  assert.deepEqual(groups.map(([p, list]) => [p.id, list.length]), [['wellness', 1], ['leisure', 2]]);
});

test('a price is shown in the record currency; a broken one is no price', () => {
  assert.equal(formatPrice({ amount: 139, currency: 'USD', unit: 'per person' }), 'USD 139 per person');
  assert.equal(formatPrice({ amount: 1250.5, currency: 'EUR', unit: '' }), 'EUR 1,250.5');
  assert.equal(toExperienceB({ price: { amount: 139, currency: 'usd' } }).price, null);
  assert.equal(toExperienceB({ price: { amount: 0, currency: 'USD' } }).price, null);
  assert.deepEqual(toExperienceB({ price: { amount: 139, currency: 'USD', unit: 'per person' } }).price, { amount: 139, currency: 'USD', unit: 'per person' });
});

test('restaurant hours drop empty rows; links must be http(s)', () => {
  const r = toRestaurant({ hours: [{ label: 'Dinner', value: '5 pm – 9 pm' }, { label: 'Lunch', value: '' }], menuUrl: 'javascript:x', property: '/properties/maui' });
  assert.deepEqual(r.hours, [{ label: 'Dinner', value: '5 pm – 9 pm' }]);
  assert.equal(r.menuUrl, '');
  assert.equal(r.property, '/properties/maui');
});

test('site images get a display rendition; other hosts are left as they are', () => {
  assert.equal(rendition('https://main--fourseasons--aemxsc.aem.live/media/fs/x.jpg', 750), 'https://main--fourseasons--aemxsc.aem.live/media/fs/x.jpg?width=750&format=webply&optimize=medium');
  assert.equal(rendition('https://images.example.com/x.jpg', 750), 'https://images.example.com/x.jpg');
  assert.equal(rendition('', 750), '');
});

test('links keep the preview tier; fields carry both editors\' marks', () => {
  assert.equal(hrefOf('/experiences/x', 'preview'), '/journeys/experiences/x?tier=preview');
  assert.equal(hrefOf('/experiences/x', 'live'), '/journeys/experiences/x');
  const m = fieldMarks('price/amount', 'Price', { type: 'number', edit: false });
  assert.equal(m['data-sc-pointer'], '/price/amount');
  assert.equal(m['data-sc-edit'], 'false');
  assert.equal(m['data-aue-prop'], 'price/amount');
  assert.equal('data-sc-edit' in fieldMarks('title', 'Title'), false);
});

test('a panel features a hero destination when it can', () => {
  assert.equal(featureOf([row('/experiences/a', 'experience', '/properties/lanai'), row('/experiences/b', 'experience', '/properties/paris')]), '/experiences/b');
  assert.equal(featureOf([row('/experiences/a', 'experience', '/properties/lanai')]), '/experiences/a');
  assert.equal(featureOf([]), '');
});

test('related records travel across destinations before repeating one', () => {
  const rows = [
    row('/e/self', 'experience', '/p/maui'), row('/e/m2', 'experience', '/p/maui'),
    row('/e/p1', 'experience', '/p/paris'), row('/e/p2', 'experience', '/p/paris'), row('/e/t1', 'experience', '/p/tokyo'),
  ];
  assert.deepEqual(relatedOf(rows, '/e/self', '/p/maui', 3), ['/e/p1', '/e/t1', '/e/m2']);
  assert.equal(relatedOf(rows, '/e/self', '/p/maui').includes('/e/self'), false);
  assert.deepEqual(byProperty(rows, ['/p/tokyo', '/p/rome', '/p/paris']).map((g) => [g.property, g.items.length]), [['/p/tokyo', 1], ['/p/paris', 2]]);
});

test("destination chips add the area only when two destinations share a city", () => {
  assert.deepEqual(placeLabels([
    { city: "Tokyo", name: "Four Seasons Hotel Tokyo at Otemachi", fallback: "tokyo" },
    { city: "Paris", name: "Four Seasons Hotel George V, Paris", fallback: "paris" },
    { city: "Tokyo", name: "Four Seasons Hotel Tokyo at Marunouchi", fallback: "marunouchi" },
    { city: "", name: "", fallback: "kyoto" },
  ]), ["Tokyo · Otemachi", "Paris", "Tokyo · Marunouchi", "kyoto"]);
});
