---
name: "Four Seasons Hotels and Resorts"
colors:
  background: "#ffffff"
  text-primary: "#000000"
  text-secondary: "#4d4d4d"
  surface-dark: "#2d2d2d"
  border: "#d8d8d8"
  muted: "#6b6b6b"
  text: "#000000"
  primary: "rgb(45 45 45 / 0.94)"
  on-primary: "#ffffff"
  link: "#ffffff"
typography:
  display:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 200
  headline:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "36px"
    fontWeight: 400
  title:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
  subtitle:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
  body:
    fontFamily: "\"Monotype Garamond\", Garamond, \"Times New Roman\", serif"
    fontSize: "18px"
    fontWeight: 400
rounded:
  s: "4px"
  m: "5px"
  l: "10px"
  primary: "4px"
spacing:
  section: "70px"
  gap: "20px"
  "2xs": "5px"
  xs: "10px"
  s: "15px"
  m: "20px"
  l: "30px"
  xl: "40px"
  "2xl": "60px"
  "3xl": "70px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.m}"
    padding: "34px 10px"
---

# Four Seasons Hotels and Resorts

<!-- stardust:provenance writtenBy=stardust:extract writtenAt=2026-12-23 readArtifacts=stardust/current/_brand-extraction.json,stardust/current/_computed-styles.json,stardust/current/pages/*.json synthesized=prose -->

## Overview
Descriptive record of fourseasons.com as captured on December 22, 2026 (7 pages: home, Maui, Oahu, Paris, Maui dining, spa and experiences). Quiet, monochrome luxury: full-bleed place photography and muted background video carry the colour. Type does the branding: wide-tracked uppercase Neue Helvetica for navigation and titles, Monotype Garamond for reading copy, and Saol Display italic for small editorial eyebrows ("Featured Properties", "Four Seasons Resort"). Voice is sensory and place-led ("An oceanfront idyll and a mountain wellness retreat").

## Colors
### Neutral
- **Background** `#ffffff`: page ground; also text on photography and the dark header.
- **Text primary** `#000000`: headings, body copy, dark bands, the solid button.
- **Text secondary** `#4d4d4d`: card meta, prices, secondary links.
- **Surface dark** `#2d2d2d` (often at 94% opacity): overlays and translucent tiles on hero media.
- **Border** `#d8d8d8`: dividers and input borders.
- **Muted** `#6b6b6b`: small meta text.
### Named Rules
- No brand hue. Every accent is black, white or a grey; colour comes only from photography.
- The default browser link blue `#0000ee` appears 80 times in the census: unstyled links leaking through.

## Typography
### Hierarchy
- **Display (h1)**: Neue Helvetica 200, 44px, uppercase, wide tracking (60px on the homepage hero).
- **Headline (h2)**: Neue Helvetica 400, 36px, uppercase, wide tracking.
- **Title (h3)**: Neue Helvetica 700, 16px, uppercase, wide tracking; card and section labels.
- **Body**: Monotype Garamond 400, 18px; property and offer descriptions.
- **Eyebrow**: Saol Display Light Italic, used sparingly above section titles.
- Scale is ad hoc (44 / 36 / 28 / 18 / 16), not modular.

## Layout
Full-bleed hero (photo or video), a booking bar directly below the property header, then alternating bands: centered intro text, a horizontal carousel of rooms, a 4-up offers row, a 3-up "Discover" card row, and long alternating image/text "by Four Seasons" features. Spacing runs on a 5px rhythm (10 / 15 / 20 / 30 / 70); sections are separated by about 70px. Property pages run 10,000–12,000px tall at 1440px.

## Elevation & Depth
Mostly flat. Soft shadows (`0 3px 20px rgba(0,0,0,.25)`) lift the featured-property card and some modals. A black-to-transparent gradient sits over the top of the hero so the white navigation stays readable.

## Shapes
Square corners for photography, cards and buttons. A 4–5px radius appears only on form controls (date and guest pickers). Thin white keyline borders frame some editorial hero panels.

## Components
- **Site header**: logo glyph, uppercase nav (Hotels & Resorts, Residence Rentals, Residences, Dining, Private Jet, Yachts, More…), CHECK RATES.
- **Property header**: property name in light wide caps, sub-nav (Resort Overview, Accommodations, Offers, Dining, More…), sticky booking bar (dates, guests, promo code).
- **Hero tile rail**: translucent square tiles over the hero (Location, Accommodations, Photos & Videos, Dining, Spa) with arrow paging.
- **Carousels**: rooms, featured properties and offers, paged by arrows; only the arrows and inner links are clickable, not the card itself.
- **Card**: image, uppercase title, Garamond meta, "From USD …" price line, small CTA.
- **Buttons**: rectangle, uppercase 700 with wide tracking; ghost white-on-dark or solid black; hover inverts.
- **Footer**: About / Reservations / News / More columns.

## Do's and Don'ts
- Do let photography and video carry colour; keep the interface black, white and grey.
- Do use wide-tracked uppercase sans for labels and Garamond for reading.
- Don't add a brand hue or rounded corners on photography.
- Observed problems (descriptive, for the redesign): 239 of 435 images have empty `alt`; property pages carry two `h1`s; inline `<style>` blocks leak into the text content of 5 of 7 pages; the homepage `h1` reads "DiscoverFour Seasons"; `/offers/` redirects to the homepage; experiences list prices but carry no Offer, Product or Event schema; card surfaces are not clickable.
