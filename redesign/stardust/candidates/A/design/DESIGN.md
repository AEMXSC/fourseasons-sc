---
name: "Four Seasons — Concept A"
colors:
  sea-mist: "#E9EEF0"
  foam: "#F7F9FA"
  deep-water: "#13222B"
  tide: "#4A5D68"
  ocean: "#0B4F6C"
  shoal: "#8A9BA5"
  white: "#FFFFFF"
  bg: "#E9EEF0"
  fg: "#13222B"
  accent: "#0B4F6C"
  text: "#13222B"
  primary: "#0B4F6C"
  on-primary: "#FFFFFF"
  link: "#0B4F6C"
typography:
  hero:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "64px"
    fontWeight: 300
    letterSpacing: "-0.5px"
    lineHeight: 1.08
  display:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "44px"
    fontWeight: 300
    letterSpacing: "-0.3px"
    lineHeight: 1.12
  headline:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.2
  title:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    letterSpacing: "0px"
    lineHeight: 1.25
  label:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.6px"
    lineHeight: 1.3
  answer:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "22px"
    fontWeight: 300
    letterSpacing: "0px"
    lineHeight: 1.45
  body:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.6
  caption:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    letterSpacing: "0px"
    lineHeight: 1.5
rounded:
  primary: "12px"
  control: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "80px"
components:
  button-primary:
    backgroundColor: "{colors.ocean}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-secondary:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.ocean}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "13px 23px"
  card:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.deep-water}"
    rounded: "{rounded.primary}"
    padding: "0 0 20px"
  input:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.deep-water}"
    typography: "{typography.answer}"
    rounded: "{rounded.control}"
    padding: "20px 24px"
  badge:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.deep-water}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  link:
    textColor: "{colors.ocean}"
    typography: "{typography.body}"
  concierge-prompt:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.deep-water}"
    typography: "{typography.hero}"
    rounded: "{rounded.primary}"
    padding: "28px 32px"
  team-handoff:
    backgroundColor: "{colors.deep-water}"
    textColor: "{colors.foam}"
    typography: "{typography.answer}"
    rounded: "{rounded.primary}"
    padding: "24px"
---

# Four Seasons — Concept A

# Concept A — Concierge

<!-- stardust:provenance writtenBy=stardust:direct (re-direct, rebrand mode) writtenAt=2026-12-22 readArtifacts=stardust/research/market-scan.md,stardust/research/market/capture.json,stardust/current/_brand-extraction.json,stardust/prototypes/index-improvements.md,stardust/direction.json synthesized=prose -->

## Overview
**North star: ask Four Seasons, and a person answers.** The homepage is a conversation, not a brochure.
- It opens on one large sentence, "Where would you like to wake up?", set in Spectral Light on a cool Sea mist ground.
- Answers come back as calm answer cards built from property, experience and offer records.
- Every answer ends with the property team, named, on Four Seasons Chat.

**Market gap (market scan, 1 and 5):** no luxury brand site opens on a question. Marriott's Ask Bonvoy is AI-only, Marriott-wide and in beta. Four Seasons answers from its own records and hands the guest to people.

**Captured trait amplified:** Four Seasons Chat, "real people, not chatbots" (`pages/mobileapp.json`), which today is a footer link.

**Category break:** sentence case, a literary serif and a cool blue-grey palette. There is no gold, no dark hero and no centred wordmark. The first screen is mostly type and air, with photography arriving inside the answers.

Voice: brief, warm and specific. The concierge asks one thing at a time and never chirps.

## Colors
- **Sea mist** `#E9EEF0`: page ground.
- **Foam** `#F7F9FA`: answer cards and the prompt.
- **Deep water** `#13222B`: text (13.9:1).
- **Tide** `#4A5D68`: secondary text and control borders (5.9:1).
- **Ocean** `#0B4F6C`: the one action colour (7.6:1, white text 8.9:1).
- **Shoal** `#8A9BA5`: decorative rules only.

### Named Rules
- **One action colour.** Ocean marks what you can do: submit, Chat with the team, Check rates. Nothing decorative is Ocean.
- **Photography lives in answers.** No full-bleed hero photo. Images appear inside answer cards and property headers, so the question owns the first screen.

## Typography
- **Spectral** (OFL): Light 300 for the question and the displays, Regular for reading, and Italic for the concierge's own voice (`answer`, 22px).
- **Hanken Grotesk** (OFL): UI, labels and captions, always sentence case.
- **Scale:** 64 / 44 / 32 / 24, body 19px, a 1.38 ratio. Everything is sentence case; this concept drops the all-caps signature entirely.

## Layout
- **Home:**
  - The question and its prompt sit at the top.
  - Intent chips follow. Each chip is a real link to a server-rendered answer page.
  - A default answer is rendered on the server (three record cards) so agents and no-JS readers get content.
  - "How it works": the guest asks, records answer, and a person follows up.
- **Property:** a scoped prompt ("Ask about Maui") above the overview and experiences.
- **Experience detail:** the facts first, then "Ask the Maui team".
- **Grid:** a 1200px container. Answers run as a single reading column (65ch) with cards beside them on wide screens.

## Elevation & Depth
Soft and flat. Foam cards sit on Sea mist with no shadow. The only shadow (`--shadow-m`) belongs to the open prompt while the guest is typing.

## Shapes
Soft corners, 12px, on cards, the prompt, buttons and chips. The softness is what turns it from a form into a conversation. Photography inside cards takes the same 12px radius.

## Components
- **Concierge prompt:** the question as the label (Spectral 64px), a large field in Spectral Italic, and a submit button in Ocean. The results region is an ARIA live region.
- **Answer card:** an image, a Spectral title, Hanken meta and a price line only from the record. The whole card is one link.
- **Team hand-off:** a Deep water panel that names the team ("The Maui team is online. Chat now") and links to Four Seasons Chat.
- **Header:** the tree mark on the left, a few sentence-case links, and Check rates in Ocean.

## Motion
Static, with no register. Answers fade in over 150ms and nothing else moves; calm is the point.

## Do's and Don'ts
- Do render the default answer on the server.
- Do name the team, never "our AI".
- Do apply every item in `stardust/prototypes/index-improvements.md`: whole-card links, no arrow carousels, clean semantics and alt text, records with JSON-LD and llms.txt, and the performance budget (Lighthouse 95+ on mobile).
- Do keep booking one tap away on every page (IA priority: commercial conversion), and keep the Four Seasons Chat hand-off reachable from every discovery path.
- Don't use the category template from the market scan (a dark photo, a centred wordmark, a booking bar and a gold accent) as the page's first impression.
- Don't invent prices, durations, staff names, ratings or reviews; they come from records or stay as marked placeholders.
