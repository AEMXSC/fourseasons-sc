<!-- stardust:provenance writtenBy=stardust:direct writtenAt=2026-12-22 readArtifacts=stardust/current/design/PRODUCT.md,stardust/current/_brand-extraction.json,stardust/current/pages/*.json,stardust/uplift-improvements.md,Downloads/Four_Seasons_CMS_RFP_Answers.docx synthesized=prose; shared by candidates A, B and C -->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Leisure and business travellers planning a luxury stay. The RFP traffic table gives about 8 million visits and 22 million pageviews a month.
- Returning guests managing an upcoming stay, mostly in the app.
- Residence owners.

They arrive from search, AI assistants and campaigns as often as from the homepage. Many land deep, on a property or an experience, with an intent already formed: "somewhere warm for a wellness week", "Maui with the kids".

## Product Purpose
Turn a traveller's intent into a stay with a named property team.

Scope: three redesign concepts for the Four Seasons CMS RFP demo (January 4–8, 2027). Each covers the homepage, the Maui property page, one experience detail page (Oceanfront Sunrise Yoga) and one app companion screen. All are rendered from the same structured records.

## Positioning
_provenance: inferred — from captured copy, the Four Seasons Chat promise, and RFP answers Q1/Q10/Q12._

Service by people, at every property. Four Seasons Chat promises a real team member, not a chatbot. Competitors automate discovery and service end to end. Four Seasons can use AI for discovery and hand the guest to a person for service. Each property keeps its own character ("Maui by Four Seasons") within one global standard.

## Operating Context
- Today: authored in AEM 6.5, with assets in AEM and Bynder, served through Akamai.
- Accenture is redesigning the experience for a late-2027 launch.
- The future CMS is structured-content storage that feeds a React/TypeScript site, native apps and chat (RFP Q10: "The CMS will not be used to determine templates").
- These concepts prove that claim: three designs on one content model.

## Capabilities and Constraints
- **Booking conversion:** CHECK RATES and the booking bar (dates, guests, promo code) stay reachable on every page. Booking and loyalty live in the website application, not the CMS.
- **One content model:** property, experience, offer and campaign records, read as JSON from `main--sc-studio-h6--aemxsc.aem.page`. A record edit, such as Sunrise Yoga going from 60 to 90 minutes, must show on all three concepts and the app.
- **Localised:** language and currency switchers.
- **Performance and agent readiness are requirements, not polish:**
  - Lighthouse at least 95 on mobile.
  - Content in the HTML.
  - JSON-LD per page type.
  - `llms.txt`, plus a `.md` and `.json` per record.
- **Fonts:**
  - Concepts A and B use open-licence (OFL) faces, self-hosted, so the pages carry no third-party font requests and stay at Lighthouse 95+. Adobe Fonts equivalents can be swapped in.
  - Concept C uses the licensed Four Seasons faces (Saol Display, Monotype Garamond, Neue Helvetica), which are customer-approved for the demo.

## Brand Commitments
- **Register:** brand (marketing and inspiration surface).
- **Personality:** quiet, assured, sensory, place-led, people-first (traits: `place-led`, `institutional`, `slow-paced`).
- **What stays (identity anchors):**
  - The name and the tree mark.
  - Four Seasons photography and video.
  - The people-first voice ("people, not chatbots").
  - The booking path.
- **What is free (re-direct, December 22, 2026):** palette, type, scale, shape and layout. Four Seasons is redesigning with Accenture, and the market scan (`stardust/research/market-scan.md`) shows the category converging on dark photography, centred wordmarks and gold. Each concept takes its own visual system. Concept C keeps Saol Display and Monotype Garamond as a thread to today's brand.
- **Anti-references:**
  - Discount-led travel UI: colourful buttons, urgency badges, "only 2 left".
  - The category template (market scan): a dark photo, a centred wordmark, a booking bar and a gold or bronze accent. Also terracotta (Belmond) and warm sand grounds (Aman), which are already owned.
  - The Generic-2026-SaaS silhouette: an oversized sans hero, a two-button CTA pair, a sticky nav and a serial footer.
  - The chatbot cliché for the concierge: bubble avatars, gradient sparkles, "Hi! I'm your AI assistant".
  - Stat-callout trust bars.

## Evidence on Hand
- **Captured pages:** home, Maui, Oahu, Paris, Maui dining, spa and experiences, and the mobile app page. Rendered HTML and screenshots are in `stardust/current/pages/` and `stardust/current/assets/screenshots/`.
- **Brand surface:** `stardust/current/_brand-extraction.json`; the census is in `stardust/current/_computed-styles.json`.
- **Records:** property, experience, offer and campaign records at `main--sc-studio-h6--aemxsc.aem.page`. These are the only source of names, durations and prices.
- **Baseline:** `stardust/uplift-improvements.md`. Lighthouse mobile 42 / 36. BlindGEO F 38 / D 53. AI readability 16% / 47%. Cards only partly clickable.
- **Absent:** real guest reviews, ratings, live room rates and named staff. Don't fabricate them; use explicit placeholders.

## Product Principles
1. **Lead with intent, not inventory:** each concept opens on what the guest wants (a question, a passion, a place), not on a list of hotels. (IA priority moves; ia-fidelity: reimagined.)
2. **Hand off to a person:** every discovery path ends one tap from the property team on Four Seasons Chat. (Tone: assured and human.)
3. **One record, every surface:** web, app and chat read the same record; nothing is typed twice. (Constraint: structured content.)
4. **Fast and legible to machines:** no concept trades Lighthouse or agent readability for effect. (Constraint: performance.)
5. **Colour belongs to the place:** each palette is drawn from a Four Seasons place (sea mist, sea glass, volcanic stone, Haleakalā first light), never from the category's default gold. (Rebrand mode; market gap 3.)

## Accessibility & Inclusion
- WCAG 2.2 AA.
- One `h1` per page and headings in order.
- `alt` text from record captions.
- Targets at least 44px.
- Visible focus in Lacquer on light grounds and Linen on dark.
- `prefers-reduced-motion` honoured; the Arrival concept falls back to static.
- Video carries a pause control.
