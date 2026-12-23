<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             mobileapp (the app companion screen, web version)
  variant:          A (Concierge)
  pageUrl:          https://www.fourseasons.com/mobileapp/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/current/pages/mobileapp.json, mobileapp.html (app copy)
    - stardust/candidates/A/design/
    - records: /offers/maui-wellness, /properties/maui, /experiences/maui-*
  stardustVersion:  1.1.5
-->
---
slug: mobileapp
variant: A
url: https://www.fourseasons.com/mobileapp/
register: product
surprise: low
dominantDimension: flow/stay-then-chat
fidelity: refined
---

# Page shape: App screen, Concept A (Concierge)

**Thesis on this page:** in the app, the concierge sits beside your stay. You see your stay and its mornings, then the team who runs them, one message away. It is built from the same records, so Sunrise Yoga at 90 minutes shows here as soon as the record changes.

It is a labelled web rendering of one native screen, a single column of at most 30rem. It has no device frame (anti-reference: rounded "app" styling).

## Sections

1. **header:** a slim bar with the logo and the line "Four Seasons app · web version". It links to the captured /mobileapp/ page.
2. **stay** (H1, the record property `name`):
   - The offer record as the stay package: headline, minimum stay and what's included.
   - Labelled "Sample stay", because there are no booking dates.
3. **itinerary** (H2 "Your mornings"):
   - The captured line "Create your dream itinerary and manage it on the go."
   - The Maui experience records as rows: the schedule as the time, then the title, the duration and the owner. Each row links to its detail, Sunrise Yoga to the A detail prototype.
4. **personalize** (H2, captured "Personalize your stay with spa, dining and experiences." as the lede under H2 "Personalize your stay"): the property's amenities as plain rows.
5. **chat** (H2 "Chat with the Maui team", from approved copy):
   - The captured line "We'll be there to help in every moment."
   - The owner hand-off panel and the prompt as a message composer.
6. **tab-bar:** "Stay" · "Mornings" · "Chat" anchors. Sticky to the bottom of the viewport, 48px targets.

## Data attributes

- **body:** `data-template="app"`.
- **stay:** `data-section="stay"`, `data-intent="show the booking"`, `data-layout="stack"`.
- **itinerary:** `data-section="itinerary"`, `data-intent="plan the days"`, `data-layout="list"`, `data-items="3"`.
- **personalize:** `data-section="personalize"`, `data-intent="inform"`, `data-layout="list"`.
- **chat:** `data-section="chat"`, `data-intent="hand off to a person"`, `data-layout="stack"`, `data-interactive="form"`.
- **tab-bar:** `nav[data-section="tab-bar"]`.

## New copy (auto-approved; recorded in direction.md)

| Where | Copy |
|---|---|
| Header line | "Four Seasons app · web version" |
| Stay label | "Sample stay" |
| H2s | "Your mornings" · "Personalize your stay" |
| Tabs | "Stay" · "Mornings" · "Chat" |
| Composer placeholder | "Message the Maui team" |

## Unsourced content

(none). The stay has no dates, and "Sample stay" says so.

```yaml
_provenance:
  capturedSourceLineage:
    - { section: header, source: "mobileapp.json (page subject); /mobileapp/ link" }
    - { section: stay, source: "records /offers/maui-wellness + /properties/maui" }
    - { section: itinerary, source: "mobileapp.html 'Create your dream itinerary…' + experience records" }
    - { section: personalize, source: "mobileapp.html 'Personalize your stay…' + property amenities" }
    - { section: chat, source: "mobileapp.html 'We'll be there to help in every moment.' + owner hand-off canon" }
  antiTemplatePass:
    - pattern: app mock
      defaultReflex: "phone device frame with rounded corners and a notch"
      alternatives: ["frameless single column labelled as web version", "device frame", "side-by-side screens"]
      picked: "frameless single column labelled as web version"
      rationale: "anti-reference rounded app styling; a frame adds nothing the RFP panel needs"
  substrateTransitions: { default: "Sea mist", exceptions: [ { section: chat hand-off, substrate: "Deep water" } ] }
  signatureElements: []
  compositionDelta_vs_B: ["stay then chat vs B's passion-coloured day planner"]
  compositionDelta_vs_C: ["light single column vs C's dark arrival countdown"]
  unsourcedContent: []
```
