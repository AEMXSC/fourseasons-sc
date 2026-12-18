import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isRefPath, splitPath } from '../src/lib/offer.ts';
import {
  candidatesFor, linked, refsIn, sourcePath, toCampaign, toExperience, toProperty, withDraft, type Graph,
} from '../src/lib/records.ts';

test('a reference is a source record path in a demo folder, never a URL or a /fr copy', () => {
  assert.ok(isRefPath('/experiences/maui-sunrise-yoga'));
  assert.ok(isRefPath('/properties/maui'));
  for (const v of ['/fr/properties/maui', 'https://x.test/properties/maui', '/roasts/x', '/properties/../x', 3, null]) {
    assert.equal(isRefPath(v), false, String(v));
  }
});

test('?path= may name the new folders with the org and site in front', () => {
  const site = { org: 'aemxsc', site: 'sc-studio-h6' };
  assert.deepEqual(splitPath('/aemxsc/sc-studio-h6/experiences/maui-sunrise-yoga', site), { ...site, path: '/experiences/maui-sunrise-yoga' });
  assert.deepEqual(splitPath('/aemxsc/sc-studio-h6/fr/campaigns/x', site), { ...site, path: '/fr/campaigns/x' });
});

test('an experience takes its fields as they are; bad values are dropped, not invented', () => {
  const x = toExperience({
    title: ' Oceanfront Sunrise Yoga ', category: 'wellness', durationMinutes: 60, schedule: 'Daily at 6:30 am',
    property: '/properties/maui', bookingUrl: 'https://example.com/book',
  });
  assert.equal(x.title, 'Oceanfront Sunrise Yoga');
  assert.equal(x.durationMinutes, 60);
  assert.equal(x.property, '/properties/maui');
  assert.equal(toExperience({ durationMinutes: '90' }).durationMinutes, null);
  assert.equal(toExperience({ durationMinutes: 0 }).durationMinutes, null);
  assert.equal(toExperience({ property: 'https://evil.test' }).property, '');
  assert.equal(toExperience({ bookingUrl: 'javascript:alert(1)' }).bookingUrl, '');
});

test('a property and a campaign keep only valid references', () => {
  assert.deepEqual(toProperty({ experiences: ['/experiences/a', 'nope', '/fr/experiences/b'] }).experiences, ['/experiences/a']);
  const c = toCampaign({ properties: ['/properties/maui'], featuredOffers: ['/offers/maui-wellness', 7], ends: 'later' });
  assert.deepEqual(c.properties, ['/properties/maui']);
  assert.deepEqual(c.featuredOffers, ['/offers/maui-wellness']);
  assert.equal(c.ends, '');
});

test('refsIn finds every reference field, single or listed', () => {
  assert.deepEqual(refsIn({ property: '/properties/maui', experiences: ['/experiences/a', '/experiences/b'], title: '/not-a-folder' }),
    ['/properties/maui', '/experiences/a', '/experiences/b']);
});

test('a French page reads the French copy first, then the source', () => {
  assert.deepEqual(candidatesFor('/experiences/a', 'fr'), ['/fr/experiences/a', '/experiences/a']);
  assert.deepEqual(candidatesFor('/experiences/a', 'en'), ['/experiences/a']);
  assert.equal(sourcePath('/fr/experiences/a'), '/experiences/a');
  assert.equal(sourcePath('/experiences/a'), '/experiences/a');
});

test("Studio's draft goes to the record read from its path, wherever it is on the page", () => {
  const graph: Graph = {
    '/properties/maui': { path: '/properties/maui', schemaName: 'property', data: { experiences: ['/experiences/a'] } },
    '/experiences/a': { path: '/fr/experiences/a', schemaName: 'experience', data: { durationMinutes: 60 } },
  };
  const next = withDraft(graph, '/fr/experiences/a', { durationMinutes: 90 });
  assert.equal(next['/experiences/a'].data.durationMinutes, 90);
  assert.equal(graph['/experiences/a'].data.durationMinutes, 60); // unchanged: a new graph
  assert.equal(withDraft(graph, '/experiences/a', { durationMinutes: 90 }), graph); // read from /fr, so no match
  assert.deepEqual(linked(next, ['/experiences/a', '/experiences/missing'], 'experience').map((r) => r.path), ['/fr/experiences/a']);
});
