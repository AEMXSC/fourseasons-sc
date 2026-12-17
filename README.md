# Hotel offer channel (Four Seasons demo)

An SC Studio channel for the Helix 6 demo site `aemxsc/sc-studio-h6`: one `offer` record shown as a
Four Seasons offer page. Adobe demo for the Four Seasons RFP; not affiliated with Four Seasons.

- Live: https://fourseasons-sc.vercel.app/?tier=preview&path=/offers/spring (Vercel project
  `remekies-projects/sc-studio-hotel-offers`, deployed from a local copy with `vercel deploy --prod`).
- Studio channel row (site config, `channels` sheet): schema `offer`, label `Website · hotel offer`,
  url `https://sc-studio-hotel-offers.vercel.app/?tier={tier}&path={path}`, device `desktop`.

## How it works

- `src/app/page.tsx` reads `<path>.json` from aem.page (`tier=preview`) or aem.live server-side:
  Helix 6 sends no CORS headers for record JSON, so a browser can't read it from another origin.
- `src/components/OfferPage.tsx` renders it on fourseasons.com's own markup and class names. Framed
  by SC Studio, it says `structured-content-ready` and renders Studio's draft as the author types
  (`src/lib/studio.ts`), so a record that was never previewed (a new French copy) still shows.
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
