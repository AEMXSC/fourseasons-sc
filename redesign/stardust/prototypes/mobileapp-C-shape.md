<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-23T00:00:00Z
  page:             mobileapp
  variant:          C (Arrival)
  pageUrl:          https://www.fourseasons.com/mobileapp/
  againstDirection: stardust/direction.md (Active 2026-12-22; Amendments 2026-12-22, 2026-12-23)
  approval:         auto ("just do all the pages", 2026-12-23); quality gates unchanged
  readArtifacts:
    - stardust/candidates/C/design/
    - stardust/current/pages/mobileapp.html; records
  stardustVersion:  1.1.5
-->
---
slug: mobileapp
variant: C
url: https://www.fourseasons.com/mobileapp/
register: brand
surprise: high
dominantDimension: hierarchy/stay-days-chat
fidelity: refined
motion: arrival (direction.json#motion; IntersectionObserver + transforms, included in -proposed.html)
---

# Page shape: mobileapp, Concept C (Arrival)

**Thesis on this page:** The same app jobs as A and B (your stay, your days, chat with the property team), on a night ground. It is a labelled web version, not a native app.

## Sections

1. **header:** app bar with the bone logo and "Four Seasons app · web version".
2. **stay** (H1 property name, then the label "Sample stay · Wailea"): the offer card with a Sunrise keyline frame, the record image, and a Lava rock body holding the headline, minimum stay and end date.
3. **day-planner** ("Your days"): one keyline row per Maui experience record, each a whole-row link.
4. **chat** ("Chat with the Maui team"): a composer that posts to Four Seasons Chat, then the captured "We’ll be there to help in every moment."
5. **tab-bar:** fixed tabs Stay · Days · Chat, with the active tab in Sunrise.

## System rules applied

- **Night outside, day inside.** Immersive chapters stay on Basalt under a scrim. Reading parts (plates, the booking panel) use Lava rock, never white.
- **One light source.** Sunrise is used only for keylines, links and the primary action. It never fills a block larger than a button.
- Square corners everywhere. The 1px Sunrise keyline frame is the only ornament. Saol 300 for titles, Garamond for reading text, and Neue Helvetica 700 in 11px capitals for labels only.
- **Scrim on all text over photographs:** a gradient that ends at 0.95 Basalt behind the copy and deepens on scroll.
- **Arrival motion:** below-fold elements rise 48px over 700ms with a 90ms stagger, and the hero has parallax. Nothing in the first viewport is ever pre-hidden. Under reduced motion, Save-Data or no JS the page is static and complete. The booking panel has no motion.
- Booking is one tap away (header Check rates and the booking panel). The chat hand-off can be reached from every discovery path.
- Labels come *after* titles: no eyebrows above headings (craft floor).
- **Exception:** the app screen has no arrival motion. App screens stay still; the runtime is omitted.

## New copy

(none beyond the approved app labels from Concepts A and B)

## Unsourced content

(none)

```yaml
_provenance:
  approval: auto ("just do all the pages")
  signatureElements: []
  compositionDelta_vs_A: ["night ground, keyline rows vs A's light frameless column"]
  compositionDelta_vs_B: ["single day list vs B's passion groups"]
  unsourcedContent: []
```
