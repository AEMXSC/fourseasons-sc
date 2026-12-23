# Journal

## 2026-12-22 · extract · fourseasons.com current state
- Crawled 7 of 8 requested pages in Chrome (home, Maui, Oahu, Paris, Maui dining, spa and experiences); `/offers/` 301s to the homepage.
- Brand: monochrome; Neue Helvetica (light, wide-tracked caps), Monotype Garamond body, Saol Display italic eyebrows; square corners; colour only from photography and video.
- 11 tensions in `stardust/current/brand-review.html`. Biggest for the pitch: 55% empty alt, CSS leaking into page text, two h1s, cards clickable only on arrows, no offers hub, no Offer/Event schema on priced experiences.
- Purpose: evidence and brand surface for three redesign concepts (Concierge, Journeys, Arrival); the target IA will differ from today's URLs.
- Named deviation: `stardust/.work/extract/build-brand.mjs` and `build-review.mjs` compose the brand extraction and review from the shipped census, because extract ships no writer for them.
- Next: baseline Lighthouse and BlindGEO, then `direct`.

## 2026-12-22 · extract · mobile app page
- Added `/mobileapp/`. The current app: dark UI, Four Seasons Chat with a person, a stay itinerary (arrival transfer, dinner), and "Things to do" experience cards with prices. Copy error live: "digital tools that are that are mobile".
- Decision (user): the app is likely in scope for redesign. Each concept gets an app companion screen fed by the same records.
