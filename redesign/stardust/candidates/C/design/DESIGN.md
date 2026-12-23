---
name: "Four Seasons — Concept C"
colors:
  basalt: "#121110"
  lava-rock: "#1E1C1A"
  bone: "#EDE7DD"
  ash: "#9A9187"
  sunrise: "#F4A98A"
  bg: "#121110"
  fg: "#EDE7DD"
  accent: "#F4A98A"
  text: "#EDE7DD"
  primary: "#F4A98A"
  on-primary: "#121110"
  link: "#F4A98A"
typography:
  hero:
    fontFamily: "\"Saol Display\", Georgia, serif"
    fontSize: "104px"
    fontWeight: 300
    letterSpacing: "-2px"
    lineHeight: 0.95
  display:
    fontFamily: "\"Saol Display\", Georgia, serif"
    fontSize: "64px"
    fontWeight: 300
    letterSpacing: "-1px"
    lineHeight: 1
  headline:
    fontFamily: "\"Saol Display\", Georgia, serif"
    fontSize: "40px"
    fontWeight: 300
    letterSpacing: "-0.4px"
    lineHeight: 1.1
  title:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 200
    letterSpacing: "1px"
    lineHeight: 1.2
  label:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "3px"
    lineHeight: 1.3
  body:
    fontFamily: "\"Monotype Garamond\", Garamond, serif"
    fontSize: "19px"
    fontWeight: 400
    letterSpacing: "0.3px"
    lineHeight: 1.65
  caption:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    letterSpacing: "0.3px"
    lineHeight: 1.5
rounded:
  primary: "0px"
  control: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "80px"
components:
  button-primary:
    backgroundColor: "{colors.sunrise}"
    textColor: "{colors.basalt}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "16px 30px"
  button-secondary:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "15px 29px"
  card:
    backgroundColor: "{colors.lava-rock}"
    textColor: "{colors.bone}"
    rounded: "{rounded.primary}"
    padding: "0 0 24px"
  input:
    backgroundColor: "{colors.lava-rock}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  badge:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.sunrise}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
  link:
    textColor: "{colors.sunrise}"
    typography: "{typography.body}"
  keyline-frame:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.primary}"
    padding: "32px"
---

# Four Seasons — Concept C

# Concept C — Arrival

<!-- stardust:provenance writtenBy=stardust:direct (re-direct, rebrand mode) writtenAt=2026-12-22 readArtifacts=stardust/research/market-scan.md,stardust/research/market/capture.json,stardust/current/_brand-extraction.json,stardust/prototypes/index-improvements.md,stardust/direction.json synthesized=prose -->

## Overview
**North star: arrive before you book.** Maui opens in the dark, before dawn. The page is a film told in chapters (Arrive, Shore, Table, Spa, Rest, Stay):
- Basalt black.
- Huge upright Saol headlines in Bone.
- Haleakalā first light (Sunrise) as the only colour.

**Market gap (market scan, 3 and 4):** 7 of 10 competitors play a hero video, so a video alone sets nobody apart. The difference is a whole-page story that still scores 95+ on mobile, against fourseasons.com's 36 on Maui today.

**Captured trait amplified:** the property film hero and full-bleed place photography (`voice.heroMedium`: Maui, Oahu).

**Category break:**
- A dark ground with no gold.
- The scale-displacement move: headlines at 104px against 11px captions.
- Sunrise keylines instead of a centred wordmark.
- Today's licensed faces (Saol, Garamond, Neue Helvetica) used at a scale and on a ground the current site never uses. Same type, new brand.

Voice: unhurried and descriptive.

## Colors
- **Basalt** `#121110`: page ground.
- **Lava rock** `#1E1C1A`: raised plates and the booking panel.
- **Bone** `#EDE7DD`: text (15.3:1).
- **Ash** `#9A9187`: captions (6.1:1).
- **Sunrise** `#F4A98A`: keylines and actions (9.8:1, Basalt text on it 9.8:1).

### Named Rules
- **One light source.** Sunrise appears only as a keyline, a link or the primary action, as if the sun were catching an edge. It never fills a block larger than a button.
- **Night outside, day inside.** Immersive chapters stay on Basalt. The reading sections (detail pages, the booking panel) use Lava rock, never white.

## Typography
- **Saol Display** 300, upright, sentence case: 104px for the hero, 64px for chapter titles. One italic word per chapter is allowed.
- **Monotype Garamond:** reading text, 19px.
- **Neue Helvetica:** 200 for titles; 700 uppercase at 11px with 3px tracking for labels, the only capitals.
- **Scale:** 104 / 64 / 40 / 28. The jump from 104px headlines to 11px labels is deliberate (scale-displacement, non-template move bank).

## Layout
- **Home:** the place film (the poster is the LCP image), then a rising plate with the intro, then destination chapters. Each chapter is a full-bleed image with a keyline-framed title.
- **Property:** a chapter sequence, then the Stay chapter with rooms and booking.
- **Experience detail:** one cinematic header, then a calm Lava rock detail page.
- **Grid:** a 1280px container. Media is full-bleed, and copy sits in a 6-column plate.

## Elevation & Depth
Depth comes from light, not shadow. A scrim deepens as you scroll, and plates rise over the media. No drop shadows.

## Shapes
Square everywhere. The 1px Sunrise keyline frame (`keyline-frame`) is the only ornament. It comes from the captured thin keyline on editorial panels, crossed with the seed's marquetry inlay.

## Components
- **Film hero:** muted and looping, with a visible pause control. The poster is the LCP image, and the video loads after idle. It is replaced by the poster under `prefers-reduced-motion` or Save-Data.
- **Chapter:** full-bleed media under a scrim, a keyline-framed Saol title, and a copy plate that rises over the media.
- **Booking panel:** a Lava rock plate with Sunrise for the primary action, reachable from every chapter.

## Motion
Register **arrival** (`--ease-out-cubic`, `--enter-duration: 700ms`, `--enter-stagger: 90ms`, `--parallax-translate: 35`). Moves: hero parallax, the rising plate, a scrim that deepens on scroll, and staggered chapter entrances. There is no motion on the booking panel. With reduced motion, the page is static and complete.

## Do's and Don'ts
- Do use IntersectionObserver plus CSS transforms only, with no motion library.
- Do keep Sunrise to edges and actions.
- Do apply every item in `stardust/prototypes/index-improvements.md`: whole-card links, no arrow carousels, clean semantics and alt text, records with JSON-LD and llms.txt, and the performance budget (Lighthouse 95+ on mobile).
- Do keep booking one tap away on every page (IA priority: commercial conversion), and keep the Four Seasons Chat hand-off reachable from every discovery path.
- Don't use the category template from the market scan (a dark photo, a centred wordmark, a booking bar and a gold accent) as the page's first impression.
- Don't invent prices, durations, staff names, ratings or reviews; they come from records or stay as marked placeholders.
