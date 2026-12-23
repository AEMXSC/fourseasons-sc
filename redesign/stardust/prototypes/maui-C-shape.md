<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             maui
  variant:          C (Arrival)
  pageUrl:          https://www.fourseasons.com/maui/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/candidates/C/design/
    - stardust/current/pages/maui.json, maui-dining.json, maui-spa.json; records
  stardustVersion:  1.1.5
-->
---
slug: maui
variant: C
url: https://www.fourseasons.com/maui/
register: brand
surprise: high
dominantDimension: hierarchy/chaptered-film
fidelity: refined
motion: arrival (direction.json#motion; IntersectionObserver + transforms, included in -proposed.html)
---

# Page shape: maui, Concept C (Arrival)

**Thesis on this page:** The property page is a film in chapters: Arrive, Shore, Table, Spa, Rest, Stay (DESIGN.md § Overview).

## Sections

1. **property-film** (#arrive): the record image, full-bleed (video slot bound to `/properties/maui#video`, with a visible pause control when the field exists).
   - Breadcrumb.
   - Keyline-framed H1 (record name), then the place label.
   - The summary and Check rates (captured booker URL).
2. **chapter-nav:** a sticky, numbered anchor row: 01 Arrive to 06 Stay.
3. **quote-plate:** the captured concierge quote and attribution on a Lava rock plate.
4. **chapter-shore** (#shore): the outrigger record image, the captured "Oceanfront on Wailea Beach" title and text, and the Outrigger Canoe Paddle row.
5. **chapter-table** (#table): type only on Basalt, with no photograph (the records hold no dining image). It carries the captured "Dining at its finest" title and text and a link to Dining.
6. **chapter-spa** (#spa): the lomi lomi record image and the captured "Spa Services" title, which links the chapter. Below it, the wellness experience rows and the hand-off line.
7. **chapter-rest** (#rest): the offer record image and the captured "Accommodations" title, which links to Premium Rooms & Suites, with that label after the title.
8. **booking-panel** (#stay): the offer. Then **footer**.

## System rules applied

- **Night outside, day inside.** Immersive chapters stay on Basalt under a scrim. Reading parts (plates, the booking panel) use Lava rock, never white.
- **One light source.** Sunrise is used only for keylines, links and the primary action. It never fills a block larger than a button.
- Square corners everywhere. The 1px Sunrise keyline frame is the only ornament. Saol 300 for titles, Garamond for reading text, and Neue Helvetica 700 in 11px capitals for labels only.
- **Scrim on all text over photographs:** a gradient that ends at 0.95 Basalt behind the copy and deepens on scroll.
- **Arrival motion:** below-fold elements rise 48px over 700ms with a 90ms stagger, and the hero has parallax. Nothing in the first viewport is ever pre-hidden. Under reduced motion, Save-Data or no JS the page is static and complete. The booking panel has no motion.
- Booking is one tap away (header Check rates and the booking panel). The chat hand-off can be reached from every discovery path.
- Labels come *after* titles: no eyebrows above headings (craft floor).
- Signature preservation: the Maui hero film is kept as the film slot (the poster stands in until the record has a video field).

## New copy (auto-approved; recorded in direction.md)

| Where | Copy |
|---|---|
| Chapter nav | "Arrive", "Shore", "Table", "Spa", "Rest", "Stay" (from candidates/C/design/DESIGN.md) |

## Unsourced content

(none)

```yaml
_provenance:
  approval: auto ("just do all the pages")
  signatureElements: [hero video → film slot /properties/maui#video]
  compositionDelta_vs_A: ["chaptered film vs A's scoped Maui question"]
  compositionDelta_vs_B: ["chapters vs B's passion groups"]
  unsourcedContent: []
```
