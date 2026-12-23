---
name: "Four Seasons — Concept B"
colors:
  paper: "#FFFFFF"
  night: "#17150F"
  driftwood: "#5E5A52"
  sand-rule: "#E6E1D8"
  sea-glass: "#2F6F62"
  saffron: "#9A5A0E"
  dusk: "#5A3E85"
  lagoon: "#1F5F8B"
  bg: "#FFFFFF"
  fg: "#17150F"
  accent: "#17150F"
  text: "#17150F"
  primary: "#17150F"
  on-primary: "#FFFFFF"
  link: "#17150F"
typography:
  hero:
    fontFamily: "\"Libre Caslon Display\", Georgia, serif"
    fontSize: "88px"
    fontWeight: 400
    letterSpacing: "-1px"
    lineHeight: 1.02
  display:
    fontFamily: "\"Libre Caslon Display\", Georgia, serif"
    fontSize: "56px"
    fontWeight: 400
    letterSpacing: "-0.5px"
    lineHeight: 1.05
  headline:
    fontFamily: "\"Libre Caslon Display\", Georgia, serif"
    fontSize: "36px"
    fontWeight: 400
    letterSpacing: "-0.2px"
    lineHeight: 1.1
  title:
    fontFamily: "\"Libre Caslon Text\", Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.2
  kicker:
    fontFamily: "Jost, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "2px"
    lineHeight: 1.2
  label:
    fontFamily: "Jost, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "1.6px"
    lineHeight: 1.3
  deck:
    fontFamily: "\"Libre Caslon Text\", Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.4
  body:
    fontFamily: "\"Libre Caslon Text\", Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.6
  caption:
    fontFamily: "Jost, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    letterSpacing: "0.2px"
    lineHeight: 1.4
rounded:
  primary: "0px"
  control: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "80px"
components:
  button-primary:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "15px 26px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "14px 25px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
    rounded: "{rounded.primary}"
    padding: "0 0 16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  badge:
    backgroundColor: "{colors.sea-glass}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "6px 12px"
  link:
    textColor: "{colors.night}"
    typography: "{typography.body}"
  passion-panel:
    backgroundColor: "{colors.sea-glass}"
    textColor: "{colors.paper}"
    typography: "{typography.display}"
    rounded: "{rounded.primary}"
    padding: "32px"
---

# Four Seasons — Concept B

# Concept B — Journeys

<!-- stardust:provenance writtenBy=stardust:direct (re-direct, rebrand mode) writtenAt=2026-12-22 readArtifacts=stardust/research/market-scan.md,stardust/research/market/capture.json,stardust/current/_brand-extraction.json,stardust/prototypes/index-improvements.md,stardust/direction.json synthesized=prose -->

## Overview
**North star: book a feeling.** The site is organised by what you want to do: Wellness, Culinary, Adventure and Family. Each passion has its own colour taken from a place, and the colour follows you from the homepage to the property page to the experience and the app.

**Market gap (market scan, 2 and 3):** Mandarin Oriental, Belmond and Auberge list activities in their navigation, but none builds the homepage around passions or shows priced experiences across properties. No luxury brand uses colour for wayfinding.

**Captured trait amplified:** the experience catalogue with durations and prices ("Haleakala Classic Sunrise Tour · 10 hours · From CAD 339 /person"), which today is three levels deep.

**Category break:** a magazine, not a hotel brochure. Big Caslon cover lines, colour blocks, an editorial grid and white space.

Voice: sensory and specific, with times of day, durations and places.

## Colors
- **Paper** `#FFFFFF`: page ground.
- **Night** `#17150F`: text and the primary button.
- **Driftwood** `#5E5A52`: meta.
- **Sand rule** `#E6E1D8`: dividers.
- **Passion colours** (white text on each passes AA):
  - **Sea glass** `#2F6F62`: Wellness.
  - **Saffron** `#9A5A0E`: Culinary.
  - **Dusk** `#5A3E85`: Adventure.
  - **Lagoon** `#1F5F8B`: Family.

### Named Rules
- **Colour means passion.** A passion colour only ever marks its passion: the panel, the kicker, the chip and the rule above a card. Never decoration, never two passions in one block.
- **Paper carries the rest.** UI chrome stays Night on Paper so the four colours read as wayfinding.

## Typography
- **Libre Caslon Display** (OFL): the cover line (88px, -1px tracking), displays and headlines, always roman. A classic book-and-magazine Caslon, cut for large sizes. Chosen by the user over a Didone and a sans-caps option (2026-12-22): "Caslon classic".
- **Libre Caslon Text** (OFL): reading text, card titles (24px), and the italic standfirst ("deck", 22px). Italic may set one phrase of a cover line; the cover line itself stays roman.
- **Jost** (OFL): kickers, labels, chips and buttons, uppercase and tracked.
- **Kicker:** the passion name in Jost uppercase, 13px, set in its colour. Capitals live only in Jost: kickers, chips and buttons.
- **Scale:** 88 / 56 / 36 / 24, body 18px.

## Layout
- **Home:**
  - A cover line ("What do you want to feel?").
  - The four passion panels as a 2×2 colour-block grid (stacked on mobile). Each panel holds a photo, the kicker and a headline, and the whole panel is a link.
  - A featured journey (the Global Wellness Journey campaign) as a row of experience cards across properties.
  - Destinations.
- **Property:** experiences first, grouped by passion with a colour rule above each group, then rooms and dining.
- **Experience detail:** a passion-coloured header band, then a fact list (duration, time, price from the record), then related experiences.
- **Grid:** a 1320px container on a 12-column magazine grid. Feature cards span 6 or 8 columns, and the rest span 4.

## Elevation & Depth
Flat. Depth comes from colour blocks and scale, not shadows.

## Shapes
Square corners on panels, cards and photography; 6px on buttons and inputs only. A 4px passion-coloured rule sits above every experience card.

## Components
- **Passion panel:** a colour block (the passion colour), a photo, the kicker and a Caslon Display headline. The whole panel is a link.
- **Experience card:** a passion rule, the image, a Caslon Text title and Driftwood meta (duration, place, price from the record). The whole card is one link.
- **Passion chips:** filter a row by passion. Outlined in the passion colour, filled when selected, and each is a real URL.
- **Fact list:** a `<dl>` of duration, time of day and price.

## Motion
Static, with no register. Hover inverts panels (photo dims, colour deepens) and rows use native scroll-snap.

## Do's and Don'ts
- Do use the identical experience card on passion, property and app surfaces.
- Do show prices only from the record, in the stored currency.
- Do apply every item in `stardust/prototypes/index-improvements.md`: whole-card links, no arrow carousels, clean semantics and alt text, records with JSON-LD and llms.txt, and the performance budget (Lighthouse 95+ on mobile).
- Do keep booking one tap away on every page (IA priority: commercial conversion), and keep the Four Seasons Chat hand-off reachable from every discovery path.
- Don't use the category template from the market scan (a dark photo, a centred wordmark, a booking bar and a gold accent) as the page's first impression.
- Don't invent prices, durations, staff names, ratings or reviews; they come from records or stay as marked placeholders.
