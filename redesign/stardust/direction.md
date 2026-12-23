<!-- stardust:provenance
  writtenBy: stardust:direct --re-direct --rebrand
  writtenAt: 2026-12-23T04:48:17.450Z
  readArtifacts:
    - stardust/research/market-scan.md
    - stardust/research/market/capture.json
    - stardust/current/_brand-extraction.json
    - stardust/direction.json
  synthesizedInputs: []
  stardustVersion: 1.1.5
-->
---
title: "Three concepts, three looks: Concierge, Journeys, Arrival"
resolvedAt: 2026-12-23T04:48:17.450Z
toolkitVersion: "v1.0 (stardust v2)"
schemaVersion: 1
---

# Active direction (2026-12-22, re-direct: rebrand)

## Phrase

> But for redesigning, why would all the designs look the same? … I'm sure they're not going to redesign their site to make it look the same.

> Let's take a look at the market, other brands, luxury brands, Marriott, competition. So that way we come up with some good ideas for redesign.

> Rerun stardust direct with the new looks.

## Restatement

Four Seasons is redesigning with Accenture, so the concepts must look like a redesign, not a refresh. The market scan shows the category converging on one template: a dark photo, a centred wordmark, a booking bar and a gold accent. fourseasons.com is part of it.

Each concept now takes its own visual system and a market gap no competitor holds:
- **A, Concierge:** conversation.
- **B, Journeys:** passion colours.
- **C, Arrival:** a night-to-dawn film.

Only the identity anchors stay: the name and tree mark, the photography, the people-first voice and the booking path. The structural floor stays as well: whole-card links, agent-readable content, and Lighthouse 95+ on mobile.

## Movements

- **register:** `brand` (unchanged).
- **mode:** `brand-faithful (Mode A)` → `rebrand`, at the user's explicit direction. The palette and type pins are lifted, and the identity anchors are kept.
- **expressive axis:** `restrained` → `committed`. B is the most expressive; A stays calm.
- **distinctiveness:** `familiar` → `distinctive` at the visual level, not just the IA.
- **tone:** quiet and assured, plus *people-first* (A), *sensory and specific* (B) and *unhurried* (C).
- **density:** `balanced (default)`, 64 / 48 / 32px (multi-audience floor).
- **ia-fidelity:** `reimagined` (unchanged).
- **constraints:** Lighthouse 95+ on mobile, agent-readable, one content model, WCAG 2.2 AA. A and B use OFL fonts, self-hosted; C uses the licensed Four Seasons faces.

## Gaps and questions

Fonts were asked, but the question was interrupted before an answer. **Default applied:** OFL fonts, self-hosted, for A and B, chosen to protect the 95+ Lighthouse budget. Adobe Fonts equivalents are a drop-in swap if preferred. C keeps the licensed Four Seasons faces as a thread to today's brand.

## Anchor references

From `stardust/research/market-scan.md`: 10 homepages captured live, plus trade press. All are cited in `direction.json#extensions.divergence.references_used`.
- **Ask Bonvoy** (AI-only, beta) and **Explora's "Talk to an Ambassador"** → A.
- **Mandarin Oriental's and Belmond's activity navigation** → B.
- **The 7-of-10 video heroes** → C must go beyond a single hero video.

## Anti-references

- **The category template:** Ritz-Carlton, St. Regis and EDITION share one Marriott layout (photo, wordmark, booking bar, bronze).
- **Colours already owned by competitors:** gold and bronze, Belmond's terracotta, Aman's warm sand ground.
- **The Generic-2026-SaaS silhouette.**
- **Chatbot clichés (A).**
- **Stat bars.**
- **Fabricated content.**

## Divergence inputs

- **mode:** rebrand plus a multi-variant fork. Reference research ran at tier 2 (web search plus live capture).
- **seed:** `5130ca11…`, rolled 1930s × marquetry × scorecard × monochrome-tint.
  - The decade and register are inert; the anchors imply 2025-now and a register per concept.
  - The monochrome-tint roll became A's cool tinted ground.
  - Marquetry became C's Sunrise keyline.
- **font deck:** off-deck, one per concept, each justified (the toolkit's listed substitutes plus the Four Seasons faces):
  - **A:** Spectral and Hanken Grotesk.
  - **B:** Libre Caslon Display, Libre Caslon Text and Jost (was Bricolage Grotesque and Source Serif 4; changed 2026-12-22 at the user's call, see Amendments).
  - **C:** Saol Display, Monotype Garamond and Neue Helvetica.
- **palette:** designed per concept from Four Seasons places, with every text pair at AA:
  - **A:** Sea mist, Foam, Deep water, Tide, Ocean.
  - **B:** Paper, Night, Driftwood, and the passions Sea glass, Saffron, Dusk and Lagoon.
  - **C:** Basalt, Lava rock, Bone, Ash, Sunrise.
- **anti-toolbox audit:**
  - 1 move used: the show-on-scroll-up header, kept because booking must stay reachable.
  - 1 move guarded and not used: scrims are required on every photo headline.
- **off-toolbox moves:** passion colour as wayfinding (B), the question as the whole first screen (A), and the Sunrise keyline (C).

## Variants

| | Concept | Look | Market gap taken | Builds on (captured) | Motion |
|---|---|---|---|---|---|
| **A** | Concierge | A cool Sea mist page, Spectral in sentence case at 64px, one Ocean action colour and soft 12px corners. Photography appears only inside answers | 1 (no luxury site opens on a question) and 5 (service as story) | Four Seasons Chat, people-first | none |
| **B** | Journeys | White Paper, four passion colours as wayfinding, Libre Caslon cover lines at 88px and a magazine grid | 2 (no passion-led homepage) and 3 (no colour wayfinding) | The experience catalogue with durations and prices | none |
| **C** | Arrival | A Basalt night page, Bone text, Sunrise keylines, Saol upright at 104px and a chaptered film | 3 (the category's colour story) and 4 (speed and readability) | The property film hero | `arrival` |

**Differentiation:** each pair now differs in palette, type family, shape language and hero layout, as well as IA priority. The shared IA priorities and the improvements floor are unchanged from the prior direction.

## Amendments

- **2026-12-22, Concept B type.** User: "Concept B doesn't feel luxury hotel. The fonts just don't work with me." Three OFL options were shown side by side (Didone cover, Caslon classic, sans caps); the user picked **B2 · Caslon classic**. B now sets Libre Caslon Display (roman cover lines and headlines), Libre Caslon Text (reading, titles, italic standfirst) and Jost (uppercase kickers, chips, buttons). Palette, layout and thesis unchanged. Overlap with C (also a serif display) is held apart by ground (Paper vs Basalt), the passion colour blocks and Caslon vs Saol.

## Named deviation

- **Record-generated prototypes (2026-12-22).** Prototype HTML for Concept A is produced by a generator (stardust/.work/prototype/build-index-A.mjs) that reads the SC records and writes the page and its markdown alternate, under impeccable new-work. Reason: the demo's hero moment is an SC Studio edit (Sunrise Yoga 60→90 min) showing on every surface; a generator re-renders on --live without hand edits. Craft decisions live in the generator's CSS and markup; contract gates run on its output. Since the Maui page (2026-12-22) the shared parts (records, cards, hand-off, offer, header, footer, base CSS) live in stardust/.work/prototype/lib-A.mjs, with one generator per page (build-index-A.mjs, build-maui-A.mjs, build-maui-experiences-A.mjs, build-mobileapp-A.mjs).
- **Concept B and C generators (2026-12-23).** Each concept has a design layer and one generator for all four of its pages:
  - B: lib-B.mjs with build-B.mjs.
  - C: lib-C.mjs with build-C.mjs.
  - Both reuse the concept-neutral data helpers in lib-A.mjs: records, display images, JSON-LD and the head/write shell.

  The gates run on their output, as for A.
- **B passion tag after the title (2026-12-23).** DESIGN.md B sets the passion name as a kicker above titles. The impeccable craft floor bans eyebrows above headings, so the tag follows the title. The colour wayfinding is unchanged.
- **C motion in the proposed file (2026-12-23).** The arrival register ships inside `<slug>-C-proposed.html`; there is no separate `-cinematic.html`. The runtime is the one DESIGN.md C names (IntersectionObserver plus CSS transforms, no Lenis):
  - Below-fold `[data-anim]` elements only get the pre-state from JS, so first paint and no-JS show everything.
  - Reduced motion and Save-Data exit early.

  Checked by stardust/.work/prototype/motion-C.mjs (Phase 2.8 stand-in). The C app screen carries no motion.

Unchanged: three UX theses on a reimagined IA, with no same-IA variant (see History).

## Command sequence (proposed)

1. `$stardust direct --re-direct --rebrand` (this run).
2. `$stardust prototype index` for A, then B, then C (`--cinematic`), fed by records from `main--sc-studio-h6--aemxsc.aem.page`.
3. Repeat for `maui`, the experience detail page and the app screen.
4. `$impeccable critique`, then `polish`. Review gate with the user.
5. Deliver on Edge Delivery branches `concierge--`, `journeys--` and `arrival--sc-studio-h6--aemxsc`.

## User confirmation

> "rerun stardust direct with the new looks", 2026-12-22.

### 2026-12-23 · Display images without Content Credentials

> "strip it for display, keep originals, then commit and push"

The record images are AI-generated and carry a ~300 KB C2PA manifest at every width the media service returns. Prototypes now show display renditions with only the C2PA chunk removed (stardust/prototypes/assets/media/, written by lib-A.mjs). JSON-LD and the markdown alternates link the originals, which keep their credentials. Maui mobile Lighthouse: 88 → 98.

## Pages in scope

`index`, `maui`, `maui-experiences` (rendered as the Oceanfront Sunrise Yoga detail) and `mobileapp`. No pages were prototyped yet, so none are marked stale.

### Authorised copy: Concept A, index (user-approved 2026-12-22, "yes build it")

- Prompt placeholder: "Somewhere warm, with a quiet morning…"
- Prompt button: "Ask"
- Chips: "By the ocean" · "Start the day moving" · "A city morning"
- Hand-off: "{owner} can take it from here." · button "Chat with the team" ({owner} from the record)
- How it works (H2 "How it works"): "Ask in your own words." · "See the places and moments that fit, from each hotel's own team." · "A person at the hotel takes it from there, on Four Seasons Chat."
- Case rewrites to sentence case on captured labels (e.g. CHECK RATES → Check rates, A World That Knows You by Heart → A world that knows you by heart).

### Authorised copy: Concept A, maui (user-approved 2026-12-22, "yes build it with the photo default")

- Breadcrumb: "Four Seasons / Maui"
- Hero secondary button: "Chat with the Maui team"
- Scoped prompt H2: "Ask about Maui" (from DESIGN.md) · placeholder "Something calm before breakfast…"
- Amenities H2: "At the resort"
- Chips: the experience records' `category` values, capitalised ("Wellness", "Adventure")
- Sub-nav "Resort Overview" shortened to "Overview"; captured story headings in sentence case ("Dining at its finest", "Connect with the rich Hawaiian culture")

### 2026-12-23 · Remaining pages built hands-off for briefs

> "just do all the pages"

**What this approves:** every remaining shape brief (A maui-experiences and mobileapp; B ×4; C ×4) and the new copy each brief lists below.

**What it does not change:** the quality gates. Every page still passes:
- the whole-card click check;
- the detector;
- the breakpoint lint;
- Lighthouse ≥ 95 on mobile;
- on C only, the motion, reduced-motion and no-JS checks.

**Not covered:** committing and pushing still wait for the user.

### Authorised copy: remaining pages (auto-approved 2026-12-23, "just do all the pages")

- **A maui-experiences:**
  - Fact labels "Duration", "When" and "Hosted by".
  - Prompt placeholder "Can beginners join?".
- **A mobileapp:**
  - "Four Seasons app · web version" and "Sample stay".
  - H2s "Your mornings" and "Personalize your stay".
  - Tabs Stay · Mornings · Chat.
  - Composer "Message the Maui team" with "Send".
- **B:**
  - H2s "Destinations", "Rooms and dining" and "Your days".
  - Header nav: the passion names (DESIGN.md).
  - Fact labels plus "Where".
  - Tabs Stay · Days · Chat.
- **C:**
  - Chapter nav "Arrive", "Shore", "Table", "Spa", "Rest", "Stay" (candidates/C/design/DESIGN.md).
  - Otherwise only captured strings, records and the copy approved above.

---

# History

## Prior direction (2026-12-22, brand-faithful Mode A) — superseded

### Phrase

> Three concepts on one content model for the Four Seasons RFP demo (Jan 4–8, 2027). Brand pinned (Mode A: Four Seasons type, palette, photography, voice); concepts differ by UX thesis, a named deviation from uplift's A/B/C trait contract. A Concierge: the front door is a question ("Where would you like to wake up?"), answers come back as record cards, with a hand-off to Four Seasons Chat (a human). B Journeys: browse by passion (wellness, culinary, adventure, family) across properties; property pages are made from experience records. C Arrival: cinematic, place-first, arrival motion register, Lighthouse ~100. Pages for each: home, Maui property, experience detail (Oceanfront Sunrise Yoga), plus one app companion screen. Whole-card click targets, JSON-LD, llms.txt, semantic headings.

### Restatement

The brand stays exactly as captured: monochrome interface, Neue Helvetica in wide-tracked capitals, Garamond for reading, Saol for the hero and eyebrows, and colour only from photography.

What moves is the information architecture. Each concept puts a different guest intent first:
- **A:** a question.
- **B:** a passion.
- **C:** a place, told cinematically.

All three read the same structured records and meet the same floor: whole-card links, no arrow carousels, clean semantics, JSON-LD, and a Lighthouse score of at least 95 on mobile. That floor is the RFP argument: the CMS stores content, and the design is free.

### Movements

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

### Gaps and questions

None asked. The phrase pinned the concepts, pages and constraints, and the plan was approved earlier. Density took its documented default.

### Anchor references

- **Four Seasons Chat**, "people, not chatbots" (captured, `pages/mobileapp.json`) → A.
- **Marriott natural-language search** and the Adobe Summit 2026 Marriott demo (from earlier plan research, not re-verified) → era and conversational expectation.
- **The captured Maui experiences catalogue** plus the Global Wellness Journey campaign record → B.
- **Captured property film heroes** (`voice.heroMedium`: Maui, Oahu) → C.

### Anti-references

- Discount-led travel UI: urgency badges, colourful buttons, star ratings.
- Rounded "app" styling.
- The Generic-2026-SaaS silhouette (toolkit § 1). Guardrail: one primary action per hero, never a CTA pair.
- Chatbot clichés in Concept A: bubble avatars, sparkles, "AI assistant".
- Stat-callout trust bars.
- Hero text on photos without a scrim.

### Divergence inputs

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

### Named deviation

**What it changes:** the variant role contract (`direct/reference/multi-variant.md`).
- **Standard:** A is a same-IA "faithful + improvements" variant; B and C each amplify one captured trait.
- **Here:** all three are UX theses on a reimagined IA. Each still declares one captured trait it amplifies, and each applies every improvements item as its floor:
  - A amplifies Four Seasons Chat.
  - B amplifies the experience catalogue.
  - C amplifies the property film hero.
- **Why:** the demo thesis needs three different experiences on one content model (RFP Q10). A same-IA refresh would not prove it.
- **Approved:** by the user, in the plan.
- **Also recorded in:** `direction.json#extensions.divergence.named_deviations`.

### Variants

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

### Improvements floor

`stardust/prototypes/index-improvements.md`, all 5 items, for every concept:
1. Whole-card links.
2. No arrow carousels.
3. Clean semantics and alt text.
4. Records with JSON-LD and llms.txt.
5. A performance budget: Lighthouse at least 95 on mobile.

### Command sequence (proposed)

1. `$stardust direct` (this run).
2. `$stardust prototype index` for A first; it sets the canon. Then B, then C (`--cinematic`).
3. Repeat for `maui`, the experience detail page and the app screen, fed by record JSON from `main--sc-studio-h6--aemxsc.aem.page`.
4. `$impeccable critique`, then `$impeccable polish` per concept. Review gate with the user.
5. Deliver on Edge Delivery: code branches `concierge--`, `journeys--` and `arrival--sc-studio-h6--aemxsc`.

### User confirmation

> Plan approved ("approved"), earlier session; "run stardust direct", 2026-12-22.

### Pages in scope

- `index` (home)
- `maui` (property)
- `maui-experiences` (the evidence page for the experience detail; the rendered detail page is Oceanfront Sunrise Yoga, from its record)
- `mobileapp` (the app companion screen)

Evidence only, not prototyped: `oahu`, `paris`, `maui-dining`, `maui-spa`.
