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
