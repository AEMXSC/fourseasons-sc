// Publishes stardust/current/brand-review.html to ../docs/ for GitHub Pages:
// viewport JPEG thumbnails instead of the (gitignored) full-page PNGs, and the
// Four Seasons font files the review uses.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const src = 'stardust/current';
const out = '../docs';
fs.mkdirSync(`${out}/assets/screenshots`, { recursive: true });
fs.copyFileSync(`${src}/assets/logo.svg`, `${out}/assets/logo.svg`);
fs.copyFileSync(`${src}/assets/favicon.png`, `${out}/assets/favicon.png`);
fs.writeFileSync(`${out}/.nojekyll`, '');
// Four Seasons fonts, published with the review (user-approved, Dec 22 2026).
fs.mkdirSync(`${out}/assets/fonts`, { recursive: true });
for (const m of fs.readFileSync(`${src}/brand-review.html`, 'utf8').matchAll(/public\/fs\/fonts\/([\w.-]+\.woff2)/g)) fs.copyFileSync(`../public/fs/fonts/${m[1]}`, `${out}/assets/fonts/${m[1]}`);

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 720, height: 450 } });
for (const f of fs.readdirSync(`${src}/assets/screenshots`).filter((n) => n.endsWith('.png'))) {
  const url = `data:image/png;base64,${fs.readFileSync(`${src}/assets/screenshots/${f}`).toString("base64")}`;
  await page.setContent(`<body style="margin:0"><img src="${url}" style="width:720px;display:block"></body>`);
  await page.waitForFunction(() => document.images[0]?.complete);
  await page.screenshot({ path: `${out}/assets/screenshots/${f.replace('.png', '.jpg')}`, type: 'jpeg', quality: 72 });
}
await browser.close();

let html = fs.readFileSync(`${src}/brand-review.html`, 'utf8');
html = html.replace(/\.\.\/\.\.\/\.\.\/public\/fs\/fonts\//g, 'assets/fonts/').replace(/(assets\/screenshots\/[\w-]+)\.png/g, '$1.jpg');
fs.writeFileSync(`${out}/index.html`, html);
console.log('published to', path.resolve(out));
