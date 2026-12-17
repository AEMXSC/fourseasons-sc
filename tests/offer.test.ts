import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatNights, isRecordPath, localeOf, recordUrl, splitPath, toOffer } from '../src/lib/offer.ts';
import { draftFor, isStudioOrigin } from '../src/lib/studio.ts';

const base = 'https://main--sc-studio-h6--aemxsc.aem.page';

test('a record path is a plain path, never a URL, extension or ..', () => {
  assert.ok(isRecordPath('/offers/spring'));
  assert.ok(isRecordPath('/fr/offers/spring'));
  for (const p of ['offers/spring', '/offers/spring.json', '/offers/../x', '//evil.com/x', '/offers/', '/Offers/X']) {
    assert.equal(isRecordPath(p), false, p);
  }
});

test('French copies live under /fr', () => {
  assert.equal(localeOf('/fr/offers/spring'), 'fr');
  assert.equal(localeOf('/offers/spring'), 'en');
  assert.equal(localeOf('/france/offers/x'), 'en');
});

test('records are read as JSON from aem.page or aem.live', () => {
  assert.equal(recordUrl('aemxsc', 'sc-studio-h6', '/offers/spring', 'preview'), `${base}/offers/spring.json`);
  assert.equal(recordUrl('aemxsc', 'sc-studio-h6', '/offers/spring', 'live'), 'https://main--sc-studio-h6--aemxsc.aem.live/offers/spring.json');
});

test('an offer takes the record fields as they are', () => {
  const offer = toOffer({
    headline: ' Spring escape ', body: 'Two nights.', ends: '2027-05-31', minimumStay: 2, included: [' Breakfast ', '', 'Spa credit'],
    image: { src: 'https://x.test/a.jpeg', alt: 'Suite' }, cta: { label: 'Book now', url: 'https://example.com/book' },
  }, base);
  assert.deepEqual(offer, {
    headline: 'Spring escape', body: 'Two nights.', ends: '2027-05-31', minimumStay: 2, included: ['Breakfast', 'Spa credit'],
    image: { src: 'https://x.test/a.jpeg', alt: 'Suite' }, cta: { label: 'Book now', url: 'https://example.com/book' },
  });
});

test('an uploaded image is served by the site; unsafe values are dropped, not invented', () => {
  assert.equal(toOffer({ image: { src: './media_ab.jpeg' } }, base).image.src, `${base}/media_ab.jpeg`);
  assert.equal(toOffer({ image: 'javascript:alert(1)' }, base).image.src, '');
  assert.equal(toOffer({ cta: { url: 'javascript:alert(1)' } }, base).cta.url, '');
  assert.equal(toOffer({ ends: 'soon' }, base).ends, '');
  assert.equal(toOffer({ minimumStay: 0 }, base).minimumStay, null);
  assert.equal(toOffer({ minimumStay: '2' }, base).minimumStay, null);
  assert.deepEqual(toOffer(null, base), {
    headline: '', body: '', ends: '', minimumStay: null, included: [], image: { src: '', alt: '' }, cta: { label: '', url: '' },
  });
});

test('a stay reads in nights, per locale', () => {
  assert.equal(formatNights(1, 'en'), '1 night');
  assert.equal(formatNights(3, 'en'), '3 nights');
  assert.equal(formatNights(2, 'fr'), '2 nuits');
});

test('dates read as Four Seasons writes them, per locale', () => {
  assert.equal(formatDate('2027-05-31', 'en'), 'May 31 2027');
  assert.equal(formatDate('2027-05-31', 'fr'), '31 mai 2027');
  assert.equal(formatDate('', 'en'), '');
});

test("only Studio's draft of this very record is taken", () => {
  const msg = { type: 'structured-content', org: 'aemxsc', site: 'sc-studio-h6', path: '/fr/offers/spring', data: { headline: 'x' } };
  assert.deepEqual(draftFor(msg, 'aemxsc', 'sc-studio-h6', '/fr/offers/spring'), { headline: 'x' });
  assert.equal(draftFor(msg, 'aemxsc', 'sc-studio-h6', '/offers/spring'), null);
  assert.equal(draftFor({ ...msg, site: 'other' }, 'aemxsc', 'sc-studio-h6', '/fr/offers/spring'), null);
  assert.equal(draftFor({ ...msg, data: [] }, 'aemxsc', 'sc-studio-h6', '/fr/offers/spring'), null);
  assert.equal(draftFor('hello', 'aemxsc', 'sc-studio-h6', '/fr/offers/spring'), null);
});

test("Studio's origins, and localhost only when the app is local", () => {
  assert.ok(isStudioOrigin('https://main--sc-studio--aemxsc.preview.da.live', 'https://app.test'));
  assert.ok(isStudioOrigin('https://sc-studio--aem-apps--adobe-rnd.preview.da.live', 'https://app.test'));
  assert.equal(isStudioOrigin('https://main--aem-apps--someone-else.preview.da.live', 'https://app.test'), false);
  assert.ok(isStudioOrigin('http://localhost:3000', 'http://localhost:3001'));
  assert.equal(isStudioOrigin('http://localhost:3000', 'https://app.test'), false);
  assert.equal(isStudioOrigin('https://evil--sc-studio--aemxsc.preview.da.live.evil.com', 'https://app.test'), false);
});

test('?path= may start with the org and site; a French record stays in the default site', () => {
  const site = { org: 'aemxsc', site: 'sc-studio-h6' };
  assert.deepEqual(splitPath('/offers/spring', site), { ...site, path: '/offers/spring' });
  assert.deepEqual(splitPath('/fr/offers/spring', site), { ...site, path: '/fr/offers/spring' });
  assert.deepEqual(splitPath('/aemxsc/sc-studio-h6/offers/spring', site), { ...site, path: '/offers/spring' });
  assert.deepEqual(splitPath('/adobe-rnd/fs-test/fr/offers/summer', site), { org: 'adobe-rnd', site: 'fs-test', path: '/fr/offers/summer' });
  assert.deepEqual(splitPath('/aemxsc/sc-studio-h6/roasts/x', site), { ...site, path: '/aemxsc/sc-studio-h6/roasts/x' });
});
