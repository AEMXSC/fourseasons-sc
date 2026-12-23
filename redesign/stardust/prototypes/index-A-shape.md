<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-22T00:00:00Z
  page:             index
  variant:          A (Concierge)
  pageUrl:          https://www.fourseasons.com/
  againstDirection: stardust/direction.md (Active 2026-12-22, re-direct: rebrand; Amendments 2026-12-22)
  consumedBy:       impeccable:craft
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/current/pages/mobileapp.json
    - stardust/current/_brand-extraction.json
    - stardust/candidates/A/design/
    - stardust/candidates/A/direction.json
    - stardust/direction.md
    - stardust/prototypes/index-improvements.md
    - records: main--sc-studio-h6--aemxsc.aem.page /campaigns/global-wellness-journey, /properties/{maui,paris,tokyo}, /experiences/{maui-sunrise-yoga,maui-lomi-lomi,maui-outrigger-canoe,paris-morning-pilates,tokyo-garden-walk}, /offers/maui-wellness
  stardustVersion:  1.1.5
-->
---
slug: index
variant: A
url: https://www.fourseasons.com/
register: brand
surprise: medium
dominantDimension: composition/question-as-first-screen
fidelity: refined
---

# Page shape: index, Concept A (Concierge)

**Thesis on this page:** the homepage is a question, and every answer is built from records. The first screen is type and air: no photo, no booking bar. Photography arrives inside the answers, and each answer ends with a named team.

**Content source:** the records on `main--sc-studio-h6--aemxsc.aem.page`, not the captured page's marketing tiles. They are the demo's content model: change Sunrise Yoga from 60 to 90 min in SC Studio, and this page changes too.

## Sections (in render order)

1. **header** (system-component role `header`, from `_brand-extraction.json#systemComponents[kind=header]`)
   - Left: the tree mark and wordmark (`current/assets/logo.svg`).
   - Middle: three sentence-case links (Hotels & Resorts, Dining, Residences).
   - Right: Sign in, then **Check rates** as the Ocean button.
   - A skip link comes first. Sticky on scroll-up only (the anti-toolbox move already justified in direction.json: booking stays reachable).
2. **concierge** (hero; H1)
   - "Where would you like to wake up?" in Spectral Light 64px (40px mobile), left-aligned in a 65ch column.
   - Below it, the captured lede, then the prompt: a large Foam field in Spectral Italic with the Ask button.
   - Then three intent chips and one plain link, "All hotels and resorts". This keeps destination access in the first viewport (IA priority: search-led).
   - No image here.
3. **answers** (ARIA live region; H2 per answer). It holds four answer panels, all rendered in the HTML so agents and no-JS readers see every one:
   - **Default answer, the Global Wellness Journey** (campaign record):
     - The campaign's `messaging` in the concierge voice (Spectral Italic 22px).
     - Three property cards: Maui, Paris, Tokyo.
     - The team hand-off.
   - **"By the ocean"**: the Maui property card, then its three experience cards (Sunrise Yoga, Lomi Lomi, Outrigger Canoe), then the Maui hand-off.
   - **"Start the day moving"**: three wellness experience cards across properties (Oceanfront Sunrise Yoga, Morning Pilates, Mindful Garden Walk), then a hand-off naming each card's team.
   - **"A city morning"**: the Paris and Tokyo property cards, then the hand-off.
   - Chips link to `#by-the-ocean` etc. The targeted panel shows, and the default hides through `:has(:target)`. This is CSS only.
4. **team-handoff** (component inside each answer, Deep water panel)
   - "{record.owner} can take it from here." plus a **Chat with the team** button (Ocean on Deep water would fail contrast, so the button is Foam with Ocean text).
   - The team name always comes from the record's `owner` field. No staff names and no "online" claim.
5. **offer** (H2)
   - The campaign's featured offer, *Wellness Journey in Wailea*.
   - Image left, text right on desktop, stacked on mobile. Headline, body, `included[]` as a list, and a meta line from `minimumStay` and `ends` ("3-night minimum · until June 30, 2027").
   - The record's CTA (**Check Rates** → the record URL) as an Ocean button. The whole card is not one link, because it holds a list; the CTA is the action.
6. **how-it-works** (H2)
   - Three short numbered lines in Spectral, as plain text, with no icons or tiles.
   - They explain the concierge to guests in guest language, never "records" or "AI".
7. **story** (H2, captured)
   - "A world that knows you by heart" with the captured paragraph and **Learn more**, as a Spectral plate on Foam.
   - Closes the page on the service promise that this concept amplifies.
8. **footer** (system-component role `footer`, captured)
   - The four captured link groups (About, Reservations, News, More), legal links and the copyright, on Deep water.

## Layout strategy

- **Container:** 1200px, with 24px side padding under 700px.
- **Concierge:** a single column of max 65ch, aligned left with the logo. The empty right side on desktop is intentional: the question owns the screen.
- **Answers:**
  - On ≥1024px, the concierge line sits in a 4-column rail with the cards in an 8-column grid beside it (3 cards in a row, or the property card plus 3 experience cards as 1 + 3).
  - On <1024px, everything stacks; cards are 1 column under 700px and 2 between 700 and 1023px.
- **Spacing:** 80px between sections (`--space-2xl`), 48px on mobile. Cards are Foam, 12px radius, with no shadow.
- **Images:** 4:3 inside cards, 12px top radius, aspect ratio reserved (CLS 0), `loading=lazy` except the first answer's first card.

## Key states

- **Default:** the Global Wellness Journey answer is shown.
- **Chip targeted:** that answer shows and the default hides; the chip shows `aria-current`.
- **Prompt submitted (no JS):** a GET to `#answers` with `?q=` scrolls to the answers. The real Brand Concierge embed (Matt Hall's tenant) replaces this in the Edge Delivery build.
- **Record without an image:** the card shows a Sea mist block with the record title, never a stock photo.

## Interaction model

- **Every card is one link:** the title link's `::after` stretches over the card (improvement 1).
  - Property cards link to the record's `bookingUrl`.
  - Experience cards link to the record's `bookingUrl`. In the Edge Delivery build they link to the experience page.
- **Chips** are `<a>` elements with 44px minimum height. **Chat with the team** links to the captured `/mobileapp/` page, where Four Seasons Chat lives today; see open questions.
- **No carousels, no arrows** (improvement 2).

## Data attributes

- `header[data-section="header"][data-intent="navigate and book"][data-layout="contained"]`
- `section[data-section="concierge"][data-intent="ask the first question"][data-layout="stack"][data-interactive="form"][data-media="none"]`
- `section[data-section="answers"][data-intent="answer from records"][data-layout="side-rail"][data-items="4"][data-media="image"][data-interactive="tabs"]`
- `div[data-module="answer-card"][data-fragment="record-card"][data-fragment-role="reuse"]` (each card; `data-fragment-source` is the record path)
- `aside[data-module="team-handoff"][data-section="team-handoff"][data-intent="hand off to a person"][data-layout="contained"]`
- `section[data-section="offer"][data-intent="drive action"][data-layout="split-media"][data-items="1"][data-media="image"]`
- `section[data-section="how-it-works"][data-intent="explain mechanic"][data-layout="stack"][data-items="3"][data-media="none"]`
- `section[data-section="story"][data-intent="build trust"][data-layout="contained"][data-media="none"]`
- `footer[data-section="footer"][data-intent="navigate"][data-layout="grid"][data-items="4"]`
- `body[data-template="landing"]`

## Agent-readable layer (improvement 4)

- **JSON-LD:**
  - `WebSite` and `Organization` (name, url, logo).
  - An `ItemList` of the three properties as `Resort` (Maui) and `Hotel` (Paris, Tokyo), with name, description, image, address locality and country, and url, all from the records.
  - `Offer` for *Wellness Journey in Wailea* (name, description, url, `validThrough` 2027-06-30).
  - Each experience as `TouristTrip`, with `duration` from `durationMinutes` (ISO 8601, e.g. `PT60M`).
- `<link rel="alternate" type="text/markdown">` points at the page `.md`. `llms.txt` is site-level and is written with the Edge Delivery build, not in this file.
- **Headings:** one H1, an H2 per section and per answer, H3 for card titles. All content is in the HTML; none is injected by script.

## Performance budget (improvement 5)

- **LCP:** the H1 text (type-only first screen), with the Spectral 300 woff2 preloaded.
- **Fonts:** Spectral 300 / 300i / 400 and Hanken Grotesk, self-hosted from `prototypes/assets/fonts/` with `font-display: swap`.
- **Scripts:** none, except the ≤10-line nav script if Phase 2.7 applies the mobile menu.
- **Images:** record images from aem.page at `?width=750&format=webply&optimize=medium` (and `width=1500` for 2x), lazy below the fold.
- **Target:** Lighthouse 95+ on mobile.

## New copy for you to approve (goes into direction.md § Pages in scope once approved)

| Where | Copy |
|---|---|
| Prompt placeholder | "Somewhere warm, with a quiet morning…" |
| Prompt button | "Ask" |
| Chips | "By the ocean" · "Start the day moving" · "A city morning" |
| Hand-off | "{owner} can take it from here." · button "Chat with the team" |
| How it works, H2 | "How it works" |
| How it works, 1 | "Ask in your own words." |
| How it works, 2 | "See the places and moments that fit, from each hotel's own team." |
| How it works, 3 | "A person at the hotel takes it from there, on Four Seasons Chat." |

Everything else is captured or comes from records (see voice classification). Case changes (CHECK RATES → Check rates) are rewrites authorised by the rebrand's sentence-case rule.

## Unsourced content (placeholder list)

(none). Every value comes from the records, the captured page or the approved copy above. Prices are not shown: the records carry none, and the design does not demand them.

## Open questions for craft

- **Chat target:** the captured `/mobileapp/` page or the property `bookingUrl`? Default: `/mobileapp/`, since that page describes chat with a person. The Edge Delivery build swaps in the Brand Concierge hand-off.
- **Offer card text:** Spectral 32px headline, body at 19px.

```yaml
_provenance:
  capturedSourceLineage:
    - { section: header, source: "site-wide system-component (_brand-extraction.json#systemComponents[kind=header]; labels from pages/index.json#ctas)" }
    - { section: concierge, source: "direction-authorized new: direction.md Variants A (the question as the whole first screen, market gap 1); lede from _brand-extraction.json#voice.firstParagraph" }
    - { section: answers, source: "consolidates captured Featured Properties carousel (pages/index.json headings h2 'Featured Properties') into record-driven answers; records listed in readArtifacts" }
    - { section: team-handoff, source: "captured Four Seasons Chat box (pages/index.json + pages/mobileapp.json 'Chat box'), promoted from a floating widget to an inline panel; team names from record.owner" }
    - { section: offer, source: "record /offers/maui-wellness (campaign featuredOffers); replaces captured hero CTA box tiles" }
    - { section: how-it-works, source: "direction-authorized new: candidates/A/design/DESIGN.md § Layout (Home: How it works)" }
    - { section: story, source: "captured h2 'The Four Seasons story' block: 'A World That Knows You by Heart' + paragraph + Learn More (pages/index.json body)" }
    - { section: footer, source: "site-wide system-component (_brand-extraction.json#systemComponents[kind=footer])" }
  antiTemplatePass:
    - pattern: hero composition
      defaultReflex: "full-bleed photo + centred wordmark + booking bar (captured; 9/10 of the market scan)"
      alternatives: ["question-only first screen with prompt", "split: question left, photo right", "photo hero with prompt overlaid (Ask Bonvoy style)"]
      picked: "question-only first screen with prompt"
      rationale: "DESIGN.md named rule 'Photography lives in answers'; market gap 1; the photo-overlay option is the category template"
      reference: "research/market-scan.md (Ask Bonvoy, Explora 'Talk to an Ambassador')"
    - pattern: property cards
      defaultReflex: "arrow carousel, 3-4 visible (captured Featured Properties)"
      alternatives: ["answer rail + 3-card grid, whole-card links", "ledger list of names", "scroll-snap row"]
      picked: "answer rail + 3-card grid"
      rationale: "each answer returns 1-4 records; a grid shows them all (improvement 2); the rail carries the concierge's voice"
    - pattern: booking bar
      defaultReflex: "dates + guests bar in the hero (captured)"
      alternatives: ["Check rates in header + offer CTA", "sticky bottom bar on mobile", "inline bar after the first answer"]
      picked: "Check rates in header + offer CTA"
      rationale: "booking stays one tap away (IA priority commercial-conversion, movable) without taking the question's screen"
    - pattern: chat entry
      defaultReflex: "floating chat bubble bottom-right (captured 'Chat box')"
      alternatives: ["inline team hand-off panel per answer", "header link", "bubble with avatar"]
      picked: "inline team hand-off panel per answer"
      rationale: "PRODUCT.md anti-reference: chatbot clichés; the hand-off names the record's team"
    - pattern: closing CTA band
      defaultReflex: "image + text 'story' band with Learn More (captured)"
      alternatives: ["Spectral type plate on Foam", "image/text split", "drop it"]
      picked: "Spectral type plate on Foam"
      rationale: "keeps photography inside answers; the captured copy is the service promise this concept amplifies"
  substrateTransitions:
    default: "Sea mist (--bg)"
    exceptions:
      - { section: team-handoff, substrate: "Deep water", purpose: "marks the moment a person takes over" }
      - { section: footer, substrate: "Deep water", purpose: "closes the page; same substrate as the hand-off so the dark surface always means 'people'" }
    note: "Foam cards and the story plate are surfaces on the ground, not substrate changes"
  voiceClassification:
    - { section: header, classification: captured-verbatim, source: "pages/index.json#ctas (case rewritten to sentence case: direction-authorized rewrite)" }
    - { section: concierge, classification: direction-authorized rewrite, copy: "Where would you like to wake up?", source: "direction.md Variants A; DESIGN.md Overview" }
    - { section: concierge, classification: captured-verbatim, copy: "Whether staying for business or leisure, discover our most inspiring properties all around the world.", source: "_brand-extraction.json#voice.firstParagraph" }
    - { section: concierge, classification: direction-authorized rewrite, copy: "placeholder, Ask, chips", source: "this brief's approved-copy table → direction.md § Pages in scope" }
    - { section: answers, classification: captured-verbatim, source: "records (campaign.messaging, property.summary, experience.summary/schedule/durationMinutes)" }
    - { section: team-handoff, classification: direction-authorized rewrite, copy: "{owner} can take it from here. / Chat with the team", source: "approved-copy table; owner from records" }
    - { section: offer, classification: captured-verbatim, source: "record /offers/maui-wellness" }
    - { section: how-it-works, classification: direction-authorized rewrite, source: "approved-copy table" }
    - { section: story, classification: captured-verbatim, source: "pages/index.json body ('A World That Knows You by Heart'); case rewritten" }
    - { section: footer, classification: captured-verbatim, source: "_brand-extraction.json#systemComponents[kind=footer]" }
  signatureElements: []
  signatureNote: "homepage hero is a still (_brand-extraction.json#voice.heroMedium: video only on property pages); no site-wide motif survives the rebrand (uppercase labels lifted by direction.md Movements)"
  compositionDelta_vs_B:
    - "first screen: a question and a form vs B's Caslon cover line over four passion colour panels"
    - "answers in a voice rail + card grid vs B's magazine grid of passion panels and experience cards"
    - "wayfinding by asking (chips are intents) vs wayfinding by colour (passions)"
  compositionDelta_vs_C:
    - "type-only first screen on Sea mist vs C's full-bleed property film on Basalt"
    - "one scrolling answer surface vs C's chaptered place-first scroll"
    - "static vs the arrival motion register"
  unsourcedContent: []
```
