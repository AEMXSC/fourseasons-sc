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

## 2026-12-22 · baseline · Lighthouse
- Lighthouse 13.9.1 CLI, one run at a time. fourseasons.com mobile: / 42/82/54/92, /maui/ 36/88/54/92. Desktop: / 77, /maui/ 65 (Maui CLS 0.438).
- Jian EDS /en/ mobile 100/100/100/69 (69 only from preview noindex). Written to uplift-improvements.md; reports in .work/lighthouse/.
- Next: BlindGEO, then `direct`.

## 2026-12-22 · baseline · BlindGEO
- / F 38, /maui/ D 53. "AI can't read" is likely the firewall 403ing unverified bot UAs (curl gets 200); plain HTML of Maui has h1, ~2.3k words, 4 JSON-LD.
- Solid findings: no llms.txt, homepage schema/credibility weak, robots.txt malformed (one-line records, no Sitemap).
- Next: `direct`.

## 2026-12-22 · direct · three concepts
- Mode A (signal-strong); ia-fidelity reimagined; density balanced (default). Candidates A Concierge, B Journeys, C Arrival in candidates/<id>/design/, each validator 0 errors.
- Palette roles renamed Linen/Lacquer/Pewter/Evening/Stone/Shale; type scale regularised 60/44/32/24/18; control borders Stone to Shale (contrast).
- Named deviation: all three are UX theses on reimagined IA (no same-IA variant A); each still amplifies one captured trait and applies all 5 items in prototypes/index-improvements.md.
- C carries the arrival register; A and B static. Seed craft (marquetry) became the keyline-frame in C.
- Next: `prototype index` for A.

## 2026-12-22 · direct · re-direct (rebrand)
- User: three concepts in one palette did not read as a redesign. Ran a market scan (research/market-scan.md, 10 sites captured live), then re-directed in rebrand mode.
- A Concierge: Sea mist/Ocean, Spectral + Hanken, sentence case, 12px corners. B Journeys: Paper + passion colours (Sea glass, Saffron, Dusk, Lagoon), Bricolage + Source Serif. C Arrival: Basalt/Bone/Sunrise, Saol + Garamond + Neue Helvetica, arrival motion.
- Kept: name, tree mark, photography, people-first voice, booking path, improvements floor. Avoided owned colours: gold/bronze, Belmond terracotta, Aman sand.
- Fonts default: OFL self-hosted for A/B (question interrupted); Adobe Fonts swap possible. Each candidate validator 0 errors. No stale pages.
- Next: `prototype index` for A.

## 2026-12-22 · direct · Concept B type amendment
- User: "Concept B doesn't feel luxury hotel. The fonts just don't work with me." Showed three OFL pairings in B's palette (.work/direct/b-fonts.html): Didone cover, Caslon classic, sans caps. User picked **B2 · Caslon classic**.
- B tokens: display Libre Caslon Display (400, roman cover lines), text Libre Caslon Text (body, 24px titles, italic deck), ui Jost (uppercase kickers, labels, chips). Validator 0 errors. direction.md § Amendments and direction.json divergence_justifications updated.
- Docs: Bricolage/Source Serif woff2 replaced by Caslon/Jost in docs/assets/fonts/oss; site rebuilt. Sample copy fixed to record values (Sunrise Yoga 60 min).
- Next: `prototype index` for A (shape brief in progress).

## 2026-12-22 · prototype · index, Concept A (Concierge)
- Shape brief stardust/prototypes/index-A-shape.md approved ("yes build it"); new copy recorded in direction.md § Authorised copy: Concept A.
- Rendered stardust/prototypes/index-A-proposed.html (+ index-A-proposed.md for agents) from the SC records by a generator (stardust/.work/prototype/build-index-A.mjs, --live refreshes records), under impeccable new-work, code-led, seed pinned by the approved brief. Named deviation: the proposed HTML is generated from records by script rather than hand-authored, so an SC Studio edit (Sunrise Yoga 60→90) re-renders it.
- Gates: :root verbatim; data-* on every section; 1 h1, no skipped levels; whole-card 22/22; CSS-only answers switch (:target + :has); mobile-first lint clean; 360–1920 no overflow, nav 16px/24px gap; detector clean; Lighthouse mobile and desktop 100/100/100/100, agentic browsing 100 (LCP 1.0 s / 0.3 s, CLS 0).
- Finish review ran inline (no subagent): fix (card titles split "George / V") → ship.
- Open: record images carry ~240 KB metadata each (strip for EDS); "Check Rates" on the offer is the record label verbatim; chat links to /mobileapp/ until Brand Concierge.
- Next: maui, then the Sunrise Yoga detail and the app screen for A; then B and C.

## plan — prototype maui, variant A: shape brief (2026-12-22)

**Prompt:** "yes commit, push to GH Pages and start Maui"
**Sub-command:** prototype (Phase 1)
**Wrote:** stardust/prototypes/maui-A-shape.md
**Notes:** Canon from index-A (header, footer, card, hand-off, offer). New: property sub-nav, record-driven property hero with framed film slot, scoped "Ask about Maui" with record-category chips, amenities list, captured staff quote (Lucas Medeiros), captured story list. Signature video is blocked (403, browser media error 4) and the property record has no video field; default is a record-bound <video> slot with the record image as poster. Awaiting user confirmation and copy approval before render.

## 2026-12-23 · prototype · maui, Concept A (Concierge)
- Shape brief stardust/prototypes/maui-A-shape.md approved ("yes build it with the photo default"); copy recorded in direction.md § Authorised copy: Concept A, maui.
- Generator split: shared parts moved to stardust/.work/prototype/lib-A.mjs; build-index-A.mjs re-checked (same body and JSON-LD; Lighthouse 100s unchanged; the homepage Maui card now links to the Maui prototype). New build-maui-A.mjs.
- Rendered stardust/prototypes/maui-A-proposed.html (+ .md). Film frame is a video slot bound to /properties/maui#video; the field is absent, so the record image shows. Video branch tested with a temporary clip (autoplay, pause, reduced motion), record restored.
- Gates: :root verbatim; provenance first; data-* on all 8 sections; 1 h1, no skips; mobile-first lint clean; 360–1920 no overflow; 3 routes × 2 widths one answer each, 36/36 card hits; detector clean (tab-rule suppression recorded); first-viewport ok at 1440 and 390.
- Lighthouse desktop 99/100/100/100, agentic 100. Mobile 88: the LCP hero image is 373 KB, ~300 KB of it a C2PA Content Credentials manifest (the images are AI-generated). Stripping it from the hero alone measured 99 / LCP 2.0 s. Decision pending with the user.
- Fixed during render: hero image was lazy (cards were built first); quote measure; story layout; leading.
- Finish review inline (no subagent): ship.

## 2026-12-23 · prototype · display images (Concept A)
- User: "strip it for display, keep originals, then commit and push". lib-A.mjs now writes credential-free display renditions (C2PA RIFF chunk removed, no re-encode; 30 files, 2.1 MB) to stardust/prototypes/assets/media and drops stale ones; JSON-LD keeps the original URLs. Recorded in direction.md as a 2026-12-23 amendment.
- Lighthouse: maui mobile 98 (LCP 2.3 s), desktop 100; index mobile and desktop 100. Click checks, detector, mobile-first lint all pass on both pages.

## render — remaining pages for A, B and C (2026-12-23)

**Prompt:** "just do all the pages"

**Approval.** Shape briefs and their new copy were auto-approved. The gates did not change. Recorded in direction.md under § 2026-12-23 · Remaining pages built hands-off for briefs and § Authorised copy: remaining pages. Committing and pushing still wait for the user.

**A (Concierge).** Pages: maui-experiences (the Oceanfront Sunrise Yoga detail) and mobileapp (the app screen, labelled web version).
- Generators: build-maui-experiences-A.mjs and build-mobileapp-A.mjs.
- CTA pairs on Maui and Sunrise became one button plus a text link (anti-reference: one primary action per hero).
- Eyebrows moved below headings or into meta lines.
- Lighthouse on mobile 100 and 100.

**B (Journeys).** All 4 pages, from lib-B.mjs and build-B.mjs.
- The passion tag follows the title (named deviation from DESIGN.md's kicker; the craft floor bans eyebrows).
- Lighthouse on mobile 99/99/100/99, desktop 100.

**C (Arrival).** All 4 pages, from lib-C.mjs and build-C.mjs.
- Design:
  - Basalt ground, Saol, Sunrise keylines.
  - Full-bleed chapters under scrims.
  - Lava rock plates and booking panel.
  - Maui told as the chapters Arrive / Shore / Table / Spa / Rest / Stay, with the film slot kept.
- Arrival motion (IntersectionObserver and transforms) ships in the proposed file (named deviation). The new motion-C.mjs checks it, and it passes:
  - nothing on screen is ever pre-hidden;
  - every element rises in;
  - the hero parallax moves;
  - reduced motion and no JS are static and complete.
- Fixed during render:
  - The scrim was too light behind the hero copy.
  - The `.wrap` padding was overridden.
  - Grid auto margins shrink-wrapped the chapter bodies.
  - Tracking was measured against `clamp()`.
  - Off-ramp font sizes moved to tokens.
  - The mobile hero pulled the 1800w rendition (247 KB). Capping phones at 1200w took mobile from 89/91 to 97/96.
- Lighthouse on mobile 97/96/99/100, desktop 100.

**Shared.**
- lib-A.mjs gained 1800w display renditions for full-bleed media.
- check-A.mjs now also probes C chapters that have no nested rows, and waits out the rise before probing.
- Detector clean on all 12 pages (root design context pointed at each concept in turn). Breakpoint lint clean.

**State.** maui-experiences and mobileapp are now prototyped; all 4 pages are prototyped, none approved.

**Next.** Docs hub for B and C, then a review with the user before any commit.
