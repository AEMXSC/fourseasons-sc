---
name: "Four Seasons — Concept C"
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
  ground: "#000000"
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
  keyline-frame:
    backgroundColor: "transparent"
    textColor: "{colors.linen}"
    rounded: "{rounded.primary}"
    padding: "32px"
---

# Four Seasons — Concept C

# Concept C — Arrival

<!-- stardust:provenance writtenBy=stardust:direct writtenAt=2026-12-22 readArtifacts=stardust/current/_brand-extraction.json,stardust/current/design/DESIGN.md,stardust/prototypes/index-improvements.md,stardust/direction.json synthesized=prose -->

## Overview
**North star: arrive before you book.** Cinematic and place-first. Maui opens on its own film, and the page moves like an arrival: the hero drifts up, a plate of content rises over it, and each chapter (the shore, the table, the spa, the room) enters in sequence. All of this happens while Lighthouse stays at 95+.

**Captured trait amplified:** the property background video and full-bleed place photography (captured on the Maui and Oahu heroes). Today it plays once and the page drops into carousels. This concept serves the *place-led* trait in PRODUCT.md.

Seed influence: the rolled craft *wood-veneer marquetry* reads as the captured thin Linen keyline that frames editorial panels. It becomes an inlaid hairline frame (`keyline-frame`) that holds chapter titles over media.

Key characteristics:
- Immersive chapters on Lacquer ground.
- The arrival motion register.
- The keyline frame.
- A reduced-motion version that is just as complete.

Voice: unhurried and descriptive.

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
- **Home:** a full-bleed place film, with a poster image as the LCP element. A rising plate carries the intro, followed by destination chapters, each one full-bleed image plus text in a keyline frame.
- **Property:** a chapter sequence (Arrive, Shore, Table, Spa, Rest, Stay). Immersive chapters run on Lacquer (`color.ground`), and the reading sections return to Linen.
- **Experience:** one cinematic header, then a calm Linen detail page.
- **Grid:** a 12-column container capped at 1280px, with balanced section padding (64 / 48 / 32px). Media is full-bleed.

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
- **Keyline frame** (`keyline-frame`): a 1px Linen hairline box inset over media that holds a chapter's eyebrow and title. It is the only ornament.
- **Chapter**: full-bleed media under a scrim, with a keyline-framed title; the copy plate rises over it.
- **Film hero**: muted, looping, with a visible pause control. The poster is the LCP image, and the video loads after idle. It is replaced by the poster under `prefers-reduced-motion` or Save-Data.

## Motion
Register **arrival** (tokens: `--ease-out-cubic`, `--enter-duration: 700ms`, `--enter-stagger: 90ms`, `--parallax-translate: 35`). Moves: hero parallax up, a rising plate, a scrim that deepens on scroll, and staggered chapter entrances. There is no motion on the booking panel or the concierge/search surfaces.

## Do's and Don'ts
- Do let photography and video carry the colour.
- Do apply every item in `stardust/prototypes/index-improvements.md`: whole-card links, no arrow carousels, clean semantics, records with JSON-LD, and the performance budget.
- Do keep every motion effect optional: `prefers-reduced-motion` gives a complete static page.
- Do ship no motion library; use IntersectionObserver plus CSS transforms only, so the motion costs nothing in Lighthouse.
- Don't add a brand hue, rounded photography, urgency badges or star ratings (none are captured, so they would be fabricated).
- Don't page content with arrows. Grids and native scroll rows only.
- Don't put a headline on a photograph without a scrim.
- Don't invent prices, durations, staff names or reviews; they come from records or stay as placeholders.
