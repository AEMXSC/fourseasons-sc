<!-- stardust:provenance
  writtenBy: stardust:direct
  writtenAt: 2026-12-22T00:00:00Z
  readArtifacts:
    - stardust/state.json
    - stardust/current/_brand-extraction.json
    - stardust/current/design/DESIGN.md
    - stardust/current/design/PRODUCT.md
    - stardust/current/pages/*.json
    - stardust/uplift-improvements.md
  synthesizedInputs: []
  stardustVersion: 1.1.5
-->
---
title: "Three concepts on one content model: Concierge, Journeys, Arrival"
resolvedAt: 2026-12-22T00:00:00Z
toolkitVersion: "v1.0 (stardust v2)"
schemaVersion: 1
---

# Active direction (2026-12-22)

## Phrase

> Three concepts on one content model for the Four Seasons RFP demo (Jan 4–8, 2027). Brand pinned (Mode A: Four Seasons type, palette, photography, voice); concepts differ by UX thesis, a named deviation from uplift's A/B/C trait contract. A Concierge: the front door is a question ("Where would you like to wake up?"), answers come back as record cards, with a hand-off to Four Seasons Chat (a human). B Journeys: browse by passion (wellness, culinary, adventure, family) across properties; property pages are made from experience records. C Arrival: cinematic, place-first, arrival motion register, Lighthouse ~100. Pages for each: home, Maui property, experience detail (Oceanfront Sunrise Yoga), plus one app companion screen. Whole-card click targets, JSON-LD, llms.txt, semantic headings.

## Restatement

The brand stays exactly as captured: monochrome interface, Neue Helvetica in wide-tracked capitals, Garamond for reading, Saol for the hero and eyebrows, and colour only from photography.

What moves is the information architecture. Each concept puts a different guest intent first:
- **A:** a question.
- **B:** a passion.
- **C:** a place, told cinematically.

All three read the same structured records and meet the same floor: whole-card links, no arrow carousels, clean semantics, JSON-LD, and a Lighthouse score of at least 95 on mobile. That floor is the RFP argument: the CMS stores content, and the design is free.

## Movements

- **register:** `brand` (inherited from `current/design/PRODUCT.md`).
- **expressive axis:** `restrained`, unchanged (Mode A).
- **tone:** quiet and assured, unchanged; adds *people-first* (A) and *sensory and specific* (B).
- **distinctiveness:** `familiar` → `distinctive` at the IA level only.
- **density:** `balanced (default)`: 64 / 48 / 32px. The multi-audience hard floor fires (more than 5 sections on captured pages) and is respected.
- **audience:** luxury leisure and business travellers who arrive with intent, often from AI assistants and search.
- **ia-fidelity:** `reimagined`, auto-pinned by "concepts differ by UX thesis".
- **constraints:**
  - Lighthouse at least 95 on mobile.
  - Agent-readable (content in HTML, JSON-LD, llms.txt).
  - One content model (sc-studio-h6 records).
  - WCAG 2.2 AA.
  - Licensed fonts are approved for the demo.

## Gaps and questions

None asked. The phrase pinned the concepts, pages and constraints, and the plan was approved earlier. Density took its documented default.

## Anchor references

- **Four Seasons Chat**, "people, not chatbots" (captured, `pages/mobileapp.json`) → A.
- **Marriott natural-language search** and the Adobe Summit 2026 Marriott demo (from earlier plan research, not re-verified) → era and conversational expectation.
- **The captured Maui experiences catalogue** plus the Global Wellness Journey campaign record → B.
- **Captured property film heroes** (`voice.heroMedium`: Maui, Oahu) → C.

## Anti-references

- Discount-led travel UI: urgency badges, colourful buttons, star ratings.
- Rounded "app" styling.
- The Generic-2026-SaaS silhouette (toolkit § 1). Guardrail: one primary action per hero, never a CTA pair.
- Chatbot clichés in Concept A: bubble avatars, sparkles, "AI assistant".
- Stat-callout trust bars.
- Hero text on photos without a scrim.

## Divergence inputs

- **mode:** A (brand-faithful) with a multi-variant fork. Signal: `signal-strong`.
- **seed:** `Four Seasons Hotels and Resorts|2026-12-22`, MD5 `5130ca11…`, rolled `1930s × Wood-veneer marquetry × Sports scorecard × monochrome-tint`. How each dimension resolved:
  - **Decade:** the anchors imply 2025-now.
  - **Craft:** marquetry is applied in C only, as the captured Linen keyline (`keyline-frame`).
  - **Register:** inert. The variant registers come from the anchors; "scorecard" conflicts with the brand register.
  - **Ground:** the brand-faithful override applies (Linen `#ffffff`). The tint would fall outside the captured palette, so it is inert.
- **font deck:** `brand-inherited` (Neue Helvetica, Monotype Garamond, Saol Display).
- **palette:** inherited, with roles renamed brand-native: Linen `#ffffff`, Lacquer `#000000`, Pewter `#4d4d4d`, Evening `#2d2d2d`, Stone `#d8d8d8`, Shale `#6b6b6b`.
- **brand-adjacent refinements (Mode A+):**
  - The type scale is regularised to 60 / 44 / 32 / 24 / 18 (ratio about 1.36; it was ad hoc).
  - Control borders change from Stone (1.4:1) to Shale (5.3:1).
- **anti-toolbox audit:** 3 hits, all justified by captured evidence:
  - Show-on-scroll-up header, because the booking path must stay reachable.
  - Wide-tracked uppercase sans, which is the brand's signature.
  - Saol italic eyebrows, kept at the captured frequency.
- **brand-faithful inversions:** pure white ground, pure black text, hex retention, 0px corners, all-caps headings.
- **off-toolbox move:** `keyline-frame` (C).

## Named deviation

**What it changes:** the variant role contract (`direct/reference/multi-variant.md`).
- **Standard:** A is a same-IA "faithful + improvements" variant; B and C each amplify one captured trait.
- **Here:** all three are UX theses on a reimagined IA. Each still declares one captured trait it amplifies, and each applies every improvements item as its floor:
  - A amplifies Four Seasons Chat.
  - B amplifies the experience catalogue.
  - C amplifies the property film hero.
- **Why:** the demo thesis needs three different experiences on one content model (RFP Q10). A same-IA refresh would not prove it.
- **Approved:** by the user, in the plan.
- **Also recorded in:** `direction.json#extensions.divergence.named_deviations`.

## Variants

| | Concept | Amplifies (captured) | In service of | Leads with (IA priority) | Motion |
|---|---|---|---|---|---|
| **A** | Concierge | Four Seasons Chat's people-first service (today a footer link) | *people-first* | The question "Where would you like to wake up?" with record-card answers and a hand-off to the property team | none (concierge is a search surface) |
| **B** | Journeys | The experience catalogue with durations and prices, three levels deep today ("Haleakala Classic Sunrise Tour · 10 hours · From CAD 339 /person") | *place-led, sensory* | A passion index (Wellness, Culinary, Adventure, Family); property pages lead with experiences | none |
| **C** | Arrival | The property film hero and full-bleed photography (`voice.heroMedium`) | *place-led, slow-paced* | A place film with a rising plate and keyline chapters | `arrival` |

**Differentiation:** each pair differs by at least 2 of section sequence, section presence, hero layout strategy and IA priority:
- **A vs B:** IA priority (query vs passion) and section presence (prompt vs passion panels).
- **A vs C:** hero layout (still with prompt vs full-bleed film) and section presence (rising plate, chapters).
- **B vs C:** property section sequence (experiences first vs chapters) and home IA priority.

**Shared IA priorities** (`direction.json#iaPriorities`, all `movable`):
- **Commercial conversion:** CHECK RATES and booking access stay reachable.
- **Audience routing:** a one-tap Chat hand-off from every discovery path.
- **Search-led IA:** destination access within two viewports of home, and the property sub-nav.

## Improvements floor

`stardust/prototypes/index-improvements.md`, all 5 items, for every concept:
1. Whole-card links.
2. No arrow carousels.
3. Clean semantics and alt text.
4. Records with JSON-LD and llms.txt.
5. A performance budget: Lighthouse at least 95 on mobile.

## Command sequence (proposed)

1. `$stardust direct` (this run).
2. `$stardust prototype index` for A first; it sets the canon. Then B, then C (`--cinematic`).
3. Repeat for `maui`, the experience detail page and the app screen, fed by record JSON from `main--sc-studio-h6--aemxsc.aem.page`.
4. `$impeccable critique`, then `$impeccable polish` per concept. Review gate with the user.
5. Deliver on Edge Delivery: code branches `concierge--`, `journeys--` and `arrival--sc-studio-h6--aemxsc`.

## User confirmation

> Plan approved ("approved"), earlier session; "run stardust direct", 2026-12-22.

## Pages in scope

- `index` (home)
- `maui` (property)
- `maui-experiences` (the evidence page for the experience detail; the rendered detail page is Oceanfront Sunrise Yoga, from its record)
- `mobileapp` (the app companion screen)

Evidence only, not prototyped: `oahu`, `paris`, `maui-dining`, `maui-spa`.
