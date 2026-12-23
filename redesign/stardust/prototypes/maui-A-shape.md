<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-22T00:00:00Z
  page:             maui
  variant:          A (Concierge)
  pageUrl:          https://www.fourseasons.com/maui/
  againstDirection: stardust/direction.md (Active 2026-12-22, re-direct: rebrand; Amendments 2026-12-22)
  consumedBy:       impeccable:craft (generator stardust/.work/prototype/, canon from index-A)
  readArtifacts:
    - stardust/current/pages/maui.json
    - stardust/current/_brand-extraction.json
    - stardust/candidates/A/design/
    - stardust/prototypes/index-A-proposed.html (canon: header, footer, card, hand-off, offer)
    - records: /properties/maui, /experiences/{maui-sunrise-yoga,maui-lomi-lomi,maui-outrigger-canoe}, /offers/maui-wellness
  stardustVersion:  1.1.5
-->
---
slug: maui
variant: A
url: https://www.fourseasons.com/maui/
register: brand
surprise: medium
dominantDimension: composition/question-as-first-screen
fidelity: refined
---

# Page shape: Maui, Concept A (Concierge)

**Thesis on this page:** the property page is a conversation with one hotel. You see the place, ask Maui, and Maui's own teams answer. Booking stays in the first screen.

**Canon from the homepage (unchanged):** the header, footer, answer card, team hand-off, offer block, tokens and type. This page adds a property header, a property sub-nav, a facts list and one quote.

## Sections (in render order)

1. **header** (canon). The breadcrumb "Four Seasons / Maui" sits under it.
2. **property-nav** (captured sub-nav as plain text links, improvement 2; it replaces the translucent hero tile rail):
   - Links: Overview · Accommodations · Dining · Spa · Offers · Location.
   - It is a row that scrolls natively on mobile, with no arrows.
3. **property-hero** (H1, from the record):
   - **Text column:**
     - The record `name` in Spectral Light 64px.
     - `city · country` in Hanken.
     - The record `summary` in the concierge's italic voice.
     - **Check rates** (Ocean, the record's `bookingUrl`) and **Chat with the Maui team** (secondary).
   - **Media column:** the property film frame, a 16:10 frame with 12px radius beside the text on desktop and under it on mobile.
     - Shows the record image as a still (see the open decision on video).
     - The only eager image on the page.
4. **ask-maui** (scoped prompt, H2 "Ask about Maui"):
   - Smaller than the homepage question (44px).
   - Same Foam prompt and Ask button.
   - Chips from the record `category` values: **Wellness** and **Adventure**.
5. **answers** (CSS-only switching, as on the homepage):
   - **Default "Discover Maui"** (captured H2): all three Maui experience cards, then a hand-off naming each card's team.
   - **"Wellness"**: Sunrise Yoga and Lomi Lomi, then the Maui wellness team.
   - **"Adventure"**: Outrigger Canoe, then the Maui guest experience team.
6. **at-the-resort** (H2): the record's `amenities` as a plain two-column typographic list in Spectral 24px, with no icons.
7. **offer** (canon): *Wellness Journey in Wailea*, from its record.
8. **people** (H2, captured):
   - The quote "The best part of my job is we have the chance to make dreams come true every day for our guests.", attributed to **Lucas Medeiros, Director of Concierge and Guest Experience**. Both quote and name are captured verbatim from `pages/maui.json`.
   - Set as a Spectral Light plate on Foam.
   - The page's proof that people answer.
9. **maui-by-four-seasons** (H2, captured; this was a second H1 on the live page, fixed here as improvement 3):
   - Three captured stories as a text list with H3 plus paragraph, no images: *Oceanfront on Wailea Beach*, *Dining At Its Finest*, *Connect with the Rich Hawaiian culture*.
10. **footer** (canon).

## Layout strategy

- **Property hero:**
  - At ≥1024px it is a 5/7 split, text left and frame right.
  - At <1024px the text sits first, then the frame.
  - Check rates sits in the first mobile viewport (IA priority: commercial conversion).
- Ask, answers and offer reuse the homepage grid. The people plate and story list are a single 65ch reading column.
- Mobile-first CSS; 80px section spacing (48px on mobile).

## Interaction model

- **Cards:** whole-card links. Experience cards link to the record `bookingUrl` until the Sunrise Yoga detail prototype exists; then Sunrise Yoga links to it.
- **Homepage link:** the homepage's Maui property card links to this page once it exists. The generator checks which prototypes are on disk.
- **Chips:** `#wellness` and `#adventure` work with `:target`, with no JS.
- **Sub-nav:** each link goes to its captured fourseasons.com page. Overview is the current page.

## Data attributes

- `section[data-section="property-nav"][data-intent="navigate the property"][data-layout="contained"]`
- `section[data-section="property-hero"][data-intent="place and book"][data-layout="split-media"][data-media="image"]`
- `section[data-section="ask-maui"][data-intent="ask the hotel"][data-layout="stack"][data-interactive="form"]`
- `section[data-section="answers"][data-intent="answer from records"][data-layout="side-rail"][data-items="3"][data-interactive="tabs"]`
- `section[data-section="at-the-resort"][data-intent="inform"][data-layout="grid"][data-items="5"][data-media="none"]`
- `section[data-section="offer"]` (canon); `section[data-section="people"][data-intent="build trust"][data-layout="contained"]`; `section[data-section="maui-by-four-seasons"][data-intent="inspire"][data-layout="stack"][data-items="3"]`
- `body[data-template="property"]`

## Agent-readable layer

- **JSON-LD:**
  - `Resort` (name, description, image, address, `amenityFeature` from `amenities`, url).
  - `BreadcrumbList`.
  - Three `TouristTrip` entries (with `duration` from `durationMinutes`).
  - `Offer`.
- **Markdown alternate** `maui-A-proposed.md`, generated from the same records.

## New copy for you to approve

| Where | Copy |
|---|---|
| Breadcrumb | "Four Seasons / Maui" |
| Hero secondary button | "Chat with the Maui team" |
| Scoped prompt H2 | "Ask about Maui" (already in DESIGN.md) |
| Prompt placeholder | "Something calm before breakfast…" |
| Amenities H2 | "At the resort" |

Captured: the sub-nav labels, "Discover Maui", the quote and attribution, "Maui by Four Seasons" and the three stories. From records: the name, place, summary, experiences, teams, amenities and the offer. Chip labels are the records' `category` values.

## Open decision: the property film

The live page's signature is its ambient hero video, which Stardust requires the redesign to keep. It can't be used here:
- The video URL refuses every request from outside fourseasons.com: 403 to curl, and a media error in Chrome.
- The property record has no video field.

**Default:** build the film frame as a `<video>` slot that plays the record's `video` field when there is one. Until then it shows the record image as its poster, with a pause control and a still fallback for reduced motion. The provenance records the gap.

Alternatives:
1. Add a `video` field to the property model in SC Studio and attach a demo clip. This is a good demo moment: "the record gains a field and every page picks it up."
2. Generate an ambient clip of the Maui image.

## Unsourced content

(none). The film frame shows the record image until a video is in the record, and that gap is noted under signature elements, not shown as a fake placeholder.

```yaml
_provenance:
  capturedSourceLineage:
    - { section: header, source: "canon: index-A-proposed.html header" }
    - { section: property-nav, source: "pages/maui.json ctas (Resort Overview, Accommodations, Dining, Spa, Offers) + hero tile rail (Location)" }
    - { section: property-hero, source: "record /properties/maui; replaces captured video hero + booking bar (pages/maui.json)" }
    - { section: ask-maui, source: "direction-authorized new: DESIGN.md § Layout (Property: a scoped prompt 'Ask about Maui')" }
    - { section: answers, source: "captured h2 'Discover Maui' experience carousel → record experiences" }
    - { section: at-the-resort, source: "record /properties/maui amenities" }
    - { section: offer, source: "canon + record /offers/maui-wellness (captured 'Featured Offers' carousel)" }
    - { section: people, source: "pages/maui.json quote + attribution (Lucas Medeiros, Director of Concierge and Guest Experience)" }
    - { section: maui-by-four-seasons, source: "pages/maui.json h1 'Maui by Four Seasons' tiles (3 of 5)" }
    - { section: footer, source: "canon: index-A-proposed.html footer" }
  antiTemplatePass:
    - pattern: property hero
      defaultReflex: "full-bleed ambient video + booking bar + translucent tile rail (captured)"
      alternatives: ["5/7 split: record text + framed film", "full-bleed film with scrim", "type-only header, film below"]
      picked: "5/7 split: record text + framed film"
      rationale: "DESIGN.md: photography in property headers, never full-bleed; booking stays in the first viewport"
    - pattern: experience carousel
      defaultReflex: "arrow carousel 'Discover Maui' (captured)"
      alternatives: ["scoped prompt + answer grid", "ledger list with durations", "scroll-snap row"]
      picked: "scoped prompt + answer grid"
      rationale: "the concept's mechanism at property scope; improvement 2"
    - pattern: amenities
      defaultReflex: "icon tiles"
      alternatives: ["typographic list", "inline sentence", "icon grid"]
      picked: "typographic list"
      rationale: "craft floor refuses icon+heading tile grids; record gives plain names"
    - pattern: story tiles
      defaultReflex: "5-slide image carousel 'Maui by Four Seasons' (captured)"
      alternatives: ["text list of 3", "image grid", "drop"]
      picked: "text list of 3"
      rationale: "photography stays in answers and the film frame; captured copy carries the place"
  substrateTransitions:
    default: "Sea mist"
    exceptions:
      - { section: team-handoff, substrate: "Deep water", purpose: "a person takes over" }
      - { section: footer, substrate: "Deep water", purpose: "canon" }
  voiceClassification:
    - { section: property-nav, classification: captured-verbatim, source: "pages/maui.json (Resort Overview → Overview: direction-authorized rewrite)" }
    - { section: property-hero, classification: captured-verbatim, source: "record /properties/maui; 'Chat with the Maui team' approved copy" }
    - { section: ask-maui, classification: direction-authorized rewrite, copy: "Ask about Maui / placeholder", source: "DESIGN.md + approved-copy table" }
    - { section: answers, classification: captured-verbatim, source: "records; 'Discover Maui' from pages/maui.json" }
    - { section: at-the-resort, classification: captured-verbatim, source: "record amenities; H2 approved copy" }
    - { section: offer, classification: captured-verbatim, source: "record /offers/maui-wellness" }
    - { section: people, classification: captured-verbatim, source: "pages/maui.json" }
    - { section: maui-by-four-seasons, classification: captured-verbatim, source: "pages/maui.json" }
  signatureElements:
    - { kind: "hero video", capturedSource: "_brand-extraction.json#voice.heroMedium (maui); pages/maui.json media.videos[0]", mechanism: "<video> slot bound to record video field (absent) → record image poster; framed, not full-bleed", fallback: "poster still; pause control; prefers-reduced-motion shows still" }
  compositionDelta_vs_B:
    - "property opens on record text + framed film and a scoped question vs B's passion-coloured cover with experience panels"
    - "experiences answered by asking (category chips) vs browsed by passion colour"
  compositionDelta_vs_C:
    - "framed film inside a split vs C's full-bleed chaptered film"
    - "static vs arrival motion"
  unsourcedContent: []
```
