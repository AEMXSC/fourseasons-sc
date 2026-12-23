<!--
_provenance:
  writtenBy: stardust:direct
  writtenAt: 2026-12-22T00:00:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/design/DESIGN.md
    - stardust/current/brand-review.html
    - stardust/current/pages/index.json
    - stardust/current/pages/maui.json
    - stardust/current/pages/maui-experiences.json
    - stardust/uplift-improvements.md
  stardustVersion: 1.1.5
  note: site-wide list; it applies to every page in scope (home, Maui, experience detail, app screen) and to all three concepts as their floor.
-->

# Improvements — fourseasons.com (all pages in scope)

1. **[missed-opportunity]** Cards respond to clicks only on their arrow or inner link. On the rooms, offers and featured-property carousels, the image and title surfaces are dead. Cedric's session data shows guests rage-clicking them.
   *Fix:* Every card is one link. The primary link's `::after` stretches over the whole card, and secondary actions sit above it with `position: relative`. Verify with a click test: 0 dead clicks.

2. **[dated-pattern]** Content is hidden behind arrow-paged carousels: rooms, featured properties, offers, and the translucent hero tile rail (Location / Accommodations / Photos & Videos / Dining / Spa). On a 1440px viewport, 3–4 items show, and the rest need several small arrow clicks. The pattern dates from around 2015.
   *Fix:* Show items in visible grids, or in rows that scroll natively with scroll-snap and a visible next card. No arrow-only paging. The hero tile rail becomes a plain text sub-nav below the hero.

3. **[contrast]** The markup fails the people and the machines reading it:
   - 239 of 435 images have empty `alt`.
   - Property pages carry two `h1`s.
   - The homepage `h1` reads "DiscoverFour Seasons" (a missing space).
   - The default link blue `#0000ee` leaks through 80 times.
   - Lighthouse accessibility scores 80–88: prohibited ARIA, links without names, malformed lists, small touch targets.

   *Fix:* One `h1` per page and headings in order. `alt` text comes from the record's image caption. Every link is styled Lacquer and has a name. Touch targets are at least 44px. Target: Lighthouse accessibility 100.

4. **[ia-clutter]** Agents can't use the structured content:
   - `/offers/` redirects to the homepage, so there is no offers hub.
   - Experiences list a duration and price ("Haleakala Classic Sunrise Tour · 10 hours · From CAD 339 /person") but carry no Offer, Product or Event schema.
   - `/llms.txt` returns 404.
   - robots.txt is malformed (one-line records, no `Sitemap:`).
   - AI citation readability is 16% on the homepage and 47% on Oahu.

   *Fix:* Every page renders from records with its content in the HTML, not behind JS. JSON-LD on each page type: Resort/Hotel, TouristTrip/Event + Offer, FAQ. Add an `llms.txt`, plus a `.md` and `.json` for each record. Target: 90%+ readability.

5. **[performance]** Lighthouse mobile performance is 42 on the homepage and 36 on Maui:
   - 424–472 requests and 4.6–5.3 MB of script.
   - Total blocking time 1.5–2.0 s and LCP 4.5–5.0 s.
   - The Maui desktop page shifts its layout by 0.438 CLS.

   *Fix:* A performance budget for every concept:
   - No client framework for content.
   - Media reserves its aspect ratio (CLS 0).
   - The hero image is the only eager request (LCP under 2.5 s on mobile).
   - Video posters stay static until the page is idle.

   Target: Lighthouse at least 95 on mobile.
