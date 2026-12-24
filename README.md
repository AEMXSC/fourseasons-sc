# Four Seasons demo channels

SC Studio channels for the Helix 6 demo site `aemxsc/sc-studio-h6`: structured records shown as
Four Seasons pages and a guest-app screen. Adobe demo for the Four Seasons RFP; not affiliated with
Four Seasons.

## Views

| URL | Record | Shows |
|---|---|---|
| `/?path=/properties/maui` | property | the property page: summary, its experiences as cards, amenities |
| `/?path=/campaigns/global-wellness-journey` | campaign | the campaign: each participating property with its wellness experiences, the featured offers |
| `/app?path=/properties/maui` | property (or one of its experiences) | the guest app's "Your stay" screen, phone-sized, labelled as a web version of a native screen |
| `/?path=/experiences/maui-sunrise-yoga` | experience | the experience's own page |
| `/?path=/experiences/maui-sunrise-yoga&view=property` | experience | the property page the experience appears on |
| `/?path=/offers/maui-wellness`, `/offers/spring` | offer | the offer page; included experiences come from their records |

Add `/fr` before the record path for French (`/?path=/fr/properties/maui`), and `&tier=live` for
published content. The hero moment: one experience record (Oceanfront Sunrise Yoga,
`durationMinutes`) appears on the property page, the campaign, the offer and the app.

- Live: https://fourseasons-sc.vercel.app/?tier=preview&path=/offers/spring (Vercel project
  `remekies-projects/sc-studio-hotel-offers`, deployed from a local copy with `vercel deploy --prod`).
- Studio channel rows (site config, `channels`): `offer` · Website · hotel offer; `experience` ·
  Website · property page (`&view=property`), Guest app (`/app`), Website · experience page;
  `property` · Website · property page, Guest app; `campaign` · Website · campaign. All use
  `https://fourseasons-sc.vercel.app…?tier={tier}&path=/{org}/{site}{path}`.
- Record images are demo stand-ins made with ew-image-studio (Gemini), stored on the site under `/media/fs/`; in the demo the Bynder picker replaces them. A record without an image shows a plain placeholder.
- Property pages add a gallery of the property's and its experiences' images; offer pages list their experiences as cards; experience pages list the other experiences at the same hotel.

## Journeys (Concept B) on `aemxsc/fourseasons`

A React front end standing in for Four Seasons' own TypeScript/React site, on the same records as
the EDS site (`AEMXSC/fourseasons-eds`), with a different design and structure: the EDS site is
place-first (Design C), Journeys is passion-first (Design B). The CMS stores structured content; each
front end decides its templates.

| URL | Shows |
|---|---|
| `/journeys` | "What do you want to feel?": five passion panels, the campaign as a journey, its offer, the destinations |
| `/journeys/passions/{wellness,adventure,culinary,culture,leisure}` | one passion across every property, grouped by destination |
| `/journeys{record path}` | a record's page by its model: `/journeys/properties/maui`, `/journeys/experiences/maui-sunrise-yoga`, `/journeys/restaurants/maui-ferraros`, offers, campaigns |
| `/journeys/app{record path}` | the guest app's stay screen for a property, or for the property of an experience, restaurant or offer (highlighted) |

- Published content (aem.live) by default; `?tier=preview` reads aem.page, and links keep it.
- Passions are the records' categories: an experience's `category`; Culinary is the restaurants plus
  the dining experience. Colours: Sea glass, Dusk, Saffron, Lacquer (`#8B2F3A`, new for Culture) and
  Lagoon (Leisure; it was Family's, and the records have no Family category).
- Lists come from the site's `records-index.json`; every card reads its record server-side
  (`src/lib/journeys/data.ts`), JSON-LD is rendered on the server (`src/lib/journeys/ld.ts`).
- Editors: framed by SC Studio it applies Studio's drafts; framed by Experience Workspace Live
  Preview it loads the preview SDK (da.live, falling back to the `sclive--da-nx` branch until da-nx
  #1174 ships), applies each record and enables click-to-select (`src/components/journeys/LiveRecords.tsx`).
  Fields carry both editors' marks (`data-sc-path`/`data-sc-pointer` and `data-content-path`/`data-aue-*`).
- Its own root layout (`src/app/(journeys)`), so fourseasons.com's stylesheets in `src/app/(classic)`
  don't load here. Fonts: Libre Caslon Display and Text, Jost (OFL), in `public/journeys/fonts`.

## How it works

- `src/lib/load.ts` reads `<path>.json` from aem.page (`tier=preview`) or aem.live server-side, and
  the records it links to, two links deep: Helix 6 sends no CORS headers for record JSON, so a browser
  can't read it from another origin. A reference is a record path; a French page reads the linked
  record's `/fr` copy first and falls back to the source, as Experience Workspace's locations do.
- `src/app/page.tsx` picks the page by the record's model; `src/app/app/page.tsx` is the guest app.
- The pages render on fourseasons.com's own markup and class names (`src/components/`; the demo's
  own cards and the app screen in `src/app/demo.css`). Framed by SC Studio, each says
  `structured-content-ready` and applies Studio's draft to whichever of its records the author is
  editing (`useStudioGraph.ts`), so editing an experience updates every card that shows it.
- It loads SC Studio's bridge (`src/app/layout.tsx`, from whichever Studio frames it: AEMXSC/sc-studio
  or adobe-rnd/aem-apps) and marks the record's fields as Universal Editor does (`data-content-path`,
  `data-aue-prop` as a pointer under `data`, e.g. `cta/label`), so Studio's visual editor selects and
  edits them on the page.
- `/fr/...` paths are French: the record's fields are translated in AEM, the page's own labels are in
  `src/lib/labels.ts`.

## Brand assets (`public/fs`)

`design3.css` and `property.css` are fourseasons.com's stylesheets, captured 2026-12-16, unchanged
except that asset URLs point at the fonts copied to `public/fs/fonts` (their font server sends no
CORS headers) or at fourseasons.com. The fonts are Four Seasons' licensed fonts, so they are not in this
repo (`.gitignore`): a clone falls back to system fonts. Deploy from a copy that has `public/fs/fonts`.

## Checks

`npm test` (pure logic), `npx eslint`, `npm run build`.
