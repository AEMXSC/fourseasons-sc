<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             maui-experiences (rendered as the Oceanfront Sunrise Yoga detail)
  variant:          A (Concierge)
  pageUrl:          https://www.fourseasons.com/maui/experiences/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/current/pages/maui-experiences.json, maui-spa.json
    - stardust/candidates/A/design/ (DESIGN.md § Layout: "Experience detail: the facts first, then 'Ask the Maui team'")
    - stardust/prototypes/index-A-proposed.html, maui-A-proposed.html (canon)
    - records: /experiences/maui-sunrise-yoga (+ maui-lomi-lomi, maui-outrigger-canoe), /properties/maui, /offers/maui-wellness
  stardustVersion:  1.1.5
-->
---
slug: maui-experiences
variant: A
url: https://www.fourseasons.com/maui/experiences/
register: brand
surprise: low
dominantDimension: hierarchy/facts-first
fidelity: refined
---

# Page shape: Oceanfront Sunrise Yoga, Concept A (Concierge)

**Thesis on this page:** an experience is answered with facts, then handed to the people who run it. The duration is the largest number on the page. It is where the SC Studio edit from 60 to 90 minutes shows.

## Sections

1. **header** (canon) and a breadcrumb: Four Seasons / Maui / Oceanfront Sunrise Yoga.
2. **experience-hero** (H1, record `title`):
   - **Facts row:** duration, schedule and team, in Spectral 44px with Hanken labels.
   - The record `summary` in italic.
   - Actions: **Chat with the team** (canon label) and **Spa Services** (captured label, linking the record's `bookingUrl`).
   - The record image in a 4:3 frame with 12px corners; the page's one eager image.
3. **ask-the-team** (H2 "Ask the Maui team", from DESIGN.md): the Foam prompt with the owner hand-off panel beside it, named from the record `owner`.
4. **you-may-also-like** (H2, captured "You May Also Like", sentence case): the property's other experience records as whole-card links.
5. **offer** (canon): the offer includes sunrise yoga.
6. **footer** (canon).

## Layout and interaction

- **Hero:** 7/5 split at ≥1024px, text first. The facts row has 3 columns at ≥700px and stacks on mobile.
- **Ask:** 7/5 split, prompt and hand-off.
- No JS. Cards follow the canon.

## Data attributes

- **experience-hero:** `data-section="experience-hero"`, `data-intent="state the facts"`, `data-layout="split-media"`, `data-media="image"`.
- **ask-the-team:** `data-section="ask-the-team"`, `data-intent="hand off to a person"`, `data-layout="split"`, `data-interactive="form"`.
- **you-may-also-like:** `data-section="you-may-also-like"`, `data-intent="cross-sell"`, `data-layout="grid"`.
- **body:** `data-template="detail"`.

## Agent-readable layer

- **JSON-LD:** TouristTrip (`duration` PT<min>M, `provider` Resort, `subjectOf` the offer), BreadcrumbList and Offer.
- **Markdown alternate.**

## New copy (auto-approved under "just do all the pages"; recorded in direction.md)

| Where | Copy |
|---|---|
| Fact labels | "Duration" · "When" · "Hosted by" |
| Prompt placeholder | "Can beginners join?" |

## Unsourced content

(none)

```yaml
_provenance:
  capturedSourceLineage:
    - { section: experience-hero, source: "record /experiences/maui-sunrise-yoga; replaces the captured experiences listing (pages/maui-experiences.json)" }
    - { section: ask-the-team, source: "DESIGN.md § Layout (Experience detail)" }
    - { section: you-may-also-like, source: "captured h2 'You May Also Like' (maui-experiences.json) → records" }
    - { section: offer, source: "canon + record /offers/maui-wellness" }
  antiTemplatePass:
    - pattern: experience detail hero
      defaultReflex: "full-bleed photo with title overlay and a price chip"
      alternatives: ["facts row beside a framed image", "type-only facts sheet", "image-first card"]
      picked: "facts row beside a framed image"
      rationale: "DESIGN.md: facts first; the duration is the demo moment"
  substrateTransitions: { default: "Sea mist", exceptions: [ { section: team-handoff, substrate: "Deep water" }, { section: footer, substrate: "Deep water" } ] }
  voiceClassification:
    - { section: experience-hero, classification: captured-verbatim, source: "record; 'Spa Services' from maui-spa.json; fact labels auto-approved" }
    - { section: ask-the-team, classification: direction-authorized rewrite, source: "DESIGN.md + auto-approved placeholder" }
  signatureElements: []
  compositionDelta_vs_B: ["facts row + hand-off vs B's passion-coloured cover with a booking ledger"]
  compositionDelta_vs_C: ["static framed image vs C's full-bleed arrival chapter"]
  unsourcedContent: []
```
