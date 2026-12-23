<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             maui-experiences
  variant:          C (Arrival)
  pageUrl:          https://www.fourseasons.com/maui/experiences/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/candidates/C/design/
    - stardust/current/pages/maui-experiences.json, maui-spa.json; records
  stardustVersion:  1.1.5
-->
---
slug: maui-experiences
variant: C
url: https://www.fourseasons.com/maui/experiences/
register: brand
surprise: high
dominantDimension: hierarchy/cinematic-then-calm
fidelity: refined
motion: arrival (direction.json#motion; IntersectionObserver + transforms, included in -proposed.html)
---

# Page shape: maui-experiences (Oceanfront Sunrise Yoga), Concept C (Arrival)

**Thesis on this page:** One cinematic header, then a calm Lava rock detail page (DESIGN.md § Layout).

## Sections

1. **experience-film:** the record image, full-bleed at 72svh.
   - Breadcrumb.
   - Keyline-framed H1 (record title), with the property label after it.
2. **detail-plate:** a Lava rock plate that rises over the film.
   - The record summary in italics.
   - Facts `<dl>`: Duration, When, Where (links to maui-C), Hosted by (record owner).
   - Chat with the team (primary), then the captured Spa Services text link.
3. **related:** the captured "You may also like", followed by rows for the other wellness experience records (with city).
4. **booking-panel**, then **footer**.

## System rules applied

- **Night outside, day inside.** Immersive chapters stay on Basalt under a scrim. Reading parts (plates, the booking panel) use Lava rock, never white.
- **One light source.** Sunrise is used only for keylines, links and the primary action. It never fills a block larger than a button.
- Square corners everywhere. The 1px Sunrise keyline frame is the only ornament. Saol 300 for titles, Garamond for reading text, and Neue Helvetica 700 in 11px capitals for labels only.
- **Scrim on all text over photographs:** a gradient that ends at 0.95 Basalt behind the copy and deepens on scroll.
- **Arrival motion:** below-fold elements rise 48px over 700ms with a 90ms stagger, and the hero has parallax. Nothing in the first viewport is ever pre-hidden. Under reduced motion, Save-Data or no JS the page is static and complete. The booking panel has no motion.
- Booking is one tap away (header Check rates and the booking panel). The chat hand-off can be reached from every discovery path.
- Labels come *after* titles: no eyebrows above headings (craft floor).

## New copy

(none beyond approved labels: "Duration", "When", "Where", "Hosted by", "Chat with the team")

## Unsourced content

(none)

```yaml
_provenance:
  approval: auto ("just do all the pages")
  signatureElements: []
  compositionDelta_vs_A: ["cinematic header + plate vs A's split detail with ask prompt"]
  compositionDelta_vs_B: ["film header vs B's colour band"]
  unsourcedContent: []
```
