<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             index
  variant:          C (Arrival)
  pageUrl:          https://www.fourseasons.com/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/candidates/C/design/
    - stardust/current/pages/index.json; records
  stardustVersion:  1.1.5
-->
---
slug: index
variant: C
url: https://www.fourseasons.com/
register: brand
surprise: high
dominantDimension: hierarchy/place-first
fidelity: refined
motion: arrival (direction.json#motion; IntersectionObserver + transforms, included in -proposed.html)
---

# Page shape: index, Concept C (Arrival)

**Thesis on this page:** Arrive before you book. The home page opens on a place film, then a plate rises with the intro, then one full-bleed chapter for each destination (DESIGN.md § Layout).

## Sections

1. **header:** solid Basalt, bone logo, Sunrise Check rates.
2. **hero** (full-bleed campaign image; the poster is the LCP image; video slot):
   - A keyline-framed H1, the captured story title "A world that knows you by heart".
   - The captured lede, set left, not centred.
   - No booking bar and no centred wordmark (DESIGN.md Don't).
3. **intro-plate:** a Lava rock plate that rises over the film, holding the captured story text and the captured "Learn more" link.
4. **destination-chapter** for each campaign property:
   - A full-bleed record image.
   - The record name as a keyline-framed H2 that links the whole chapter (Maui goes to maui-C, the others to the booking URL).
   - City and country as a label after the title, then the summary.
5. **featured-journey:** the campaign name and messaging, three experience rows with Sunrise keylines (whole-row links), then the owners' hand-off line.
6. **booking-panel:** the offer record on Lava rock (headline, minimum stay, end date, body, included items, Check Rates). No motion.
7. **footer:** dark, captured labels.

## System rules applied

- **Night outside, day inside.** Immersive chapters stay on Basalt under a scrim. Reading parts (plates, the booking panel) use Lava rock, never white.
- **One light source.** Sunrise is used only for keylines, links and the primary action. It never fills a block larger than a button.
- Square corners everywhere. The 1px Sunrise keyline frame is the only ornament. Saol 300 for titles, Garamond for reading text, and Neue Helvetica 700 in 11px capitals for labels only.
- **Scrim on all text over photographs:** a gradient that ends at 0.95 Basalt behind the copy and deepens on scroll.
- **Arrival motion:** below-fold elements rise 48px over 700ms with a 90ms stagger, and the hero has parallax. Nothing in the first viewport is ever pre-hidden. Under reduced motion, Save-Data or no JS the page is static and complete. The booking panel has no motion.
- Booking is one tap away (header Check rates and the booking panel). The chat hand-off can be reached from every discovery path.
- Labels come *after* titles: no eyebrows above headings (craft floor).

## New copy

(none: every string is captured or comes from a record; the hand-off line is approved copy from Concept A)

## Unsourced content

(none)

```yaml
_provenance:
  approval: auto ("just do all the pages")
  signatureElements: [hero film slot]
  compositionDelta_vs_A: ["full-bleed film and chapters vs A's question front door with answer cards"]
  compositionDelta_vs_B: ["place chapters vs B's 2x2 passion panels"]
  unsourcedContent: []
```
