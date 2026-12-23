---
name: "Four Seasons — Concept B"
colors:
  linen: "#ffffff"
  lacquer: "#000000"
  pewter: "#4d4d4d"
  evening: "#2d2d2d"
  stone: "#d8d8d8"
  shale: "#6b6b6b"
  bg: "#ffffff"
  fg: "#000000"
  accent: "#000000"
  text: "#000000"
  primary: "#000000"
  on-primary: "#ffffff"
  link: "#000000"
typography:
  hero:
    fontFamily: "\"Saol Display\", Georgia, serif"
    fontSize: "60px"
    fontWeight: 300
    letterSpacing: "2px"
    lineHeight: 1.1
  display:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 200
    letterSpacing: "6px"
    lineHeight: 1.15
  headline:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 200
    letterSpacing: "5px"
    lineHeight: 1.2
  title:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 200
    letterSpacing: "4px"
    lineHeight: 1.25
  subtitle:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "4px"
    lineHeight: 1.3
  label:
    fontFamily: "\"Neue Helvetica\", \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "3px"
    lineHeight: 1.3
  eyebrow:
    fontFamily: "\"Saol Display\", Georgia, serif"
    fontSize: "20px"
    fontWeight: 300
    letterSpacing: "0px"
    lineHeight: 1.3
  body:
    fontFamily: "\"Monotype Garamond\", Garamond, \"Times New Roman\", serif"
    fontSize: "18px"
    fontWeight: 400
    letterSpacing: "0.5px"
    lineHeight: 1.55
  caption:
    fontFamily: "\"Monotype Garamond\", Garamond, \"Times New Roman\", serif"
    fontSize: "15px"
    fontWeight: 400
    letterSpacing: "0.3px"
    lineHeight: 1.5
rounded:
  primary: "0px"
  control: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "80px"
components:
  button-primary:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.linen}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "16px 32px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.lacquer}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "15px 31px"
  card:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.lacquer}"
    rounded: "{rounded.primary}"
    padding: "0 0 24px"
  input:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.lacquer}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  badge:
    backgroundColor: "transparent"
    textColor: "{colors.lacquer}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "8px 14px"
  link:
    textColor: "{colors.lacquer}"
    typography: "{typography.body}"
  passion-chip:
    backgroundColor: "transparent"
    textColor: "{colors.lacquer}"
    typography: "{typography.label}"
    rounded: "{rounded.primary}"
    padding: "10px 18px"
---

# Four Seasons — Concept B

# Concept B — Journeys

<!-- stardust:provenance writtenBy=stardust:direct writtenAt=2026-12-22 readArtifacts=stardust/current/_brand-extraction.json,stardust/current/design/DESIGN.md,stardust/prototypes/index-improvements.md,stardust/direction.json synthesized=prose -->

## Overview
**North star: book what you want to feel, not a room.** The homepage is a passion index (Wellness, Culinary, Adventure, Family). Each passion opens a journey across properties made from experience records. A property page leads with what you can do there before it shows the rooms.

**Captured trait amplified:** the experience catalogue, with its durations and prices ("Haleakala Classic Sunrise Tour · 10 hours · From CAD 339 /person"). The current site keeps it three levels deep, behind Maui › Experiences › Load More. This concept serves the *place-led, sensory* trait in PRODUCT.md and the reuse principle: one experience record shows on the passion page, the property page and the app.

Key characteristics:
- The IA is organised by passion.
- Experience records are the main building block.
- Property pages are composed from those records.

Voice: sensory and specific (durations, times of day, places).

## Colors
Colour comes from photography and video, never from the interface. The palette is the captured one, renamed in the brand's own terms.

### Neutral
- **Linen** `#ffffff`: page ground, and text on photography and dark bands.
- **Lacquer** `#000000`: headings, body copy, the solid button and the focus ring on light grounds.
- **Pewter** `#4d4d4d`: secondary text such as card meta, durations and prices (8.4:1 on Linen).
- **Evening** `#2d2d2d`: dark bands and overlays on media.
- **Shale** `#6b6b6b`: small meta text and form-control borders (5.3:1 on Linen; it passes the 3:1 non-text rule).
- **Stone** `#d8d8d8`: decorative dividers only, never a control boundary.

### Named Rules
- **No brand hue.** No variant introduces a colour outside these six. Badges, states and selection use weight, rule lines or inversion, never colour.
- **Pure black and white are deliberate.** `#000` and `#fff` are the brand's own values (a brand-faithful inversion of the "no pure black/white" rule).
- **No unstyled links.** Every link is Lacquer on light grounds or Linen on dark ones. The browser-blue leak (80 instances in the census) ends here.
- **Every headline on a photo gets a scrim.** Use a black-to-transparent gradient (the captured treatment) strong enough to bring text to 4.5:1.

## Typography
### Hierarchy
- **Hero** (homepage-level display): Saol Display 300, 60px, uppercase, 2px tracking. At most one per page.
- **Display (h1)**: Neue Helvetica 200, 44px, uppercase, 6px tracking.
- **Headline (h2)**: Neue Helvetica 200, 32px, uppercase, 5px tracking.
- **Title (h2 in bands, h3 in panels)**: Neue Helvetica 200, 24px, uppercase, 4px tracking.
- **Subtitle (card titles)**: Neue Helvetica 700, 16px, uppercase, 4px tracking.
- **Label (buttons, nav, chips)**: Neue Helvetica 700, 12px, uppercase, 3px tracking.
- **Eyebrow**: Saol Display Light Italic, 20px, mixed case. Used sparingly above section titles.
- **Body**: Monotype Garamond 18px / 1.55, 0.5px tracking. **Caption**: Garamond 15px.

The ad hoc captured scale (44 / 36 / 28 / 18 / 16) is regularised to a ratio of about 1.36 (60 / 44 / 32 / 24 / 18). The families, weights and tracking are unchanged.

### Named Rules
- Uppercase belongs to the sans; the serif is never set in capitals except the Saol hero. (This keeps the brand's all-caps signature, a brand-faithful inversion of the "sentence case" reflex.)
- Reading copy is Garamond, at 65–75ch.

## Layout
- **Home:** a short hero line, then the passion index as four large photographic panels in a 2×2 grid on desktop (stacked on mobile). Next comes a featured journey (campaign: Global Wellness Journey) as a row of experience cards across properties, then destinations.
- **Property:** experiences first, grouped by passion, then rooms and dining.
- **Experience:** a detail page with the facts (duration, time, price from the record) in a definition list, then related experiences in the same passion.
- **Grid:** a 12-column container capped at 1280px, with balanced section padding (64 / 48 / 32px).

## Elevation & Depth
Flat by default. One soft shadow (`--shadow-m`) is reserved for a surface that floats over media: a booking panel, a sheet or a dialog. Depth over photography comes from the scrim gradient, not from shadows.

## Shapes
Square corners on photography, cards, buttons and chips (`--radius: 0`). A 4px radius (`--radius-control`) appears only on form controls: date, guest and text inputs. Rule lines are 1px Stone dividers on light grounds and 1px Linen keylines on dark.

## Components
- **Site header**: tree mark, uppercase label nav and CHECK RATES. The header shows again when the guest scrolls up; it is not a fixed sticky bar.
- **Booking access**: dates, guests and promo code in one panel, reachable from every page (IA priority: commercial conversion).
- **Record card**: image (fixed aspect ratio), uppercase subtitle, Garamond meta (duration, location) and a price line only when the record has one. **The whole card is one link.**
- **Chat hand-off**: "Chat with the Maui team" opens Four Seasons Chat for that property. It is labelled as people, never as a bot.
- **Buttons**: solid Lacquer with Linen text, or a 1px Lacquer outline. The hover inverts (fill ↔ outline). On dark grounds the colours flip.
- **Footer**: link columns (About, Reservations, News, More), language and currency.
- **Passion panel**: a photograph with a scrim, a Saol italic eyebrow and an uppercase title. The whole panel is a link.
- **Passion chips** (`passion-chip`): filter a journey row by passion. Label type, 1px outline, inverted when selected. Each is a real URL.
- **Fact list**: duration, time of day and price from the record, as `<dl>` in Label and Garamond.

## Motion
Static. Hover inversion and native scroll-snap only; no register is engaged.

## Do's and Don'ts
- Do let photography and video carry the colour.
- Do apply every item in `stardust/prototypes/index-improvements.md`: whole-card links, no arrow carousels, clean semantics, records with JSON-LD, and the performance budget.
- Do reuse the same experience record on the passion, property and app surfaces; the card is identical everywhere.
- Do show price lines only from the record ("From CAD 339 /person"), with the currency as stored.
- Don't add a brand hue, rounded photography, urgency badges or star ratings (none are captured, so they would be fabricated).
- Don't page content with arrows. Grids and native scroll rows only.
- Don't put a headline on a photograph without a scrim.
- Don't invent prices, durations, staff names or reviews; they come from records or stay as placeholders.
