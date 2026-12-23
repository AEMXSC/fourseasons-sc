<!-- stardust:provenance writtenBy=stardust:extract writtenAt=2026-12-23 readArtifacts=stardust/current/_brand-extraction.json,stardust/current/pages/*.json,Downloads/Four_Seasons_CMS_RFP_Answers.docx synthesized=prose -->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Leisure and business travellers planning a luxury stay (about 8 million monthly visits, 22 million pageviews per the RFP traffic table), returning guests managing a stay, and residence owners. Pages are reached from search, AI assistants and campaigns as often as from the homepage.

## Product Purpose
fourseasons.com is the brand's front door for 130+ hotels, resorts and residences: it inspires (place, dining, spa, experiences), then converts through the booking bar and CHECK RATES. Success is a direct booking or a conversation with the property team on Four Seasons Chat.

## Positioning
_provenance: inferred — from captured copy and the 2017–2019 Four Seasons Chat announcements._
Service by people: Four Seasons Chat promises a real team member at every property, not a chatbot. Each property keeps its own character ("Maui by Four Seasons") inside one global standard.

## Operating Context
Authored today in AEM 6.5 with assets in AEM and Bynder; served through Akamai. A digital transformation with Accenture is redesigning the experience for a new launch in late 2027; the future CMS is structured-content storage feeding a React/TypeScript website, native apps and chat.

## Capabilities and Constraints
- Booking bar (dates, guests, promo code) on every property page; booking and loyalty live in the website application, not the CMS.
- Property sub-navigation: Overview, Accommodations, Offers, Dining, Experiences, Spa & Wellness and many "More…" items.
- Localised (language and currency switchers).
- `/offers/` has no hub: it redirects to the homepage.

## Brand Commitments
- Register: **brand** (marketing and inspiration surface).
- Name, logo (the tree mark) and licensed fonts: Neue Helvetica, Monotype Garamond and Saol Display.
- Personality: quiet, assured, sensory, place-led; monochrome interface, colour from photography.
- Anti-references observed: busy discount-led travel UI, colourful buttons, rounded "app" styling.

## Evidence on Hand
- 7 captured pages with rendered HTML and full-page screenshots: `stardust/current/pages/`, `stardust/current/assets/screenshots/`.
- Brand surface: `stardust/current/_brand-extraction.json`; census: `stardust/current/_computed-styles.json`.
- Logo `stardust/current/assets/logo.svg`; favicon `stardust/current/assets/favicon.png`.
- Structured demo records (property, experience, offer, campaign) at `main--sc-studio-h6--aemxsc.aem.page`.
- External baseline (Adobe AI Content Visibility Checker, Dec 2026): homepage 16% citation readability (9,247 missing words); Oahu 47% (1,830).
- Absent: real guest reviews, ratings and live prices; don't fabricate them.

## Product Principles
_provenance: inferred — from captured copy and RFP answers._
1. Place first: every page sells a place and a feeling before a room.
2. People behind the product: digital surfaces lead to a named team member.
3. One standard, local character: global structure, property-owned stories.
4. Content outlives templates: the CMS stores structured content; designs change around it.

## Accessibility & Inclusion
WCAG 2.2 AA expected for a global brand. Current gaps: 55% of images have empty alt text, duplicate `h1`s on property pages, and interaction targets limited to small arrows.
