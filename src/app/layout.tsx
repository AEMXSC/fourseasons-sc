import type { Metadata, Viewport } from 'next';
import './demo.css';

// fourseasons.com's own stylesheets, unchanged except that their asset URLs point at the fonts
// copied here (public/fs/fonts) or at fourseasons.com. See README.md.
export const metadata: Metadata = {
  title: 'Four Seasons (demo)',
  description: 'Adobe demo: hotel offers, properties and experiences from AEM structured content on Helix 6. Not affiliated with Four Seasons.',
  robots: { index: false, follow: false },
  // the site the records live in, for SC Studio's bridge
  other: { 'sc:site': `${process.env.AEM_ORG ?? 'aemxsc'}/${process.env.AEM_SITE ?? 'sc-studio-h6'}` },
};

// SC Studio's bridge (click a field in the form to find it here; edit in place in the visual
// editor). Each Studio trusts only its own bridge, so load the one from the Studio framing the page,
// on its branch: adobe-rnd/aem-apps where it is moving (PR #102), else AEMXSC/sc-studio (main
// outside Studio's own hosts). Nothing outside a frame.
const LOAD_BRIDGE = `(function(){if(window.self===window.top)return;var o='';try{o=new URL(document.referrer).origin}catch(e){}
var a=/^https:\\/\\/([a-z0-9-]+)--aem-apps--adobe-rnd\\./.exec(o),x=/^https:\\/\\/([a-z0-9-]+)--sc-studio--aemxsc\\./.exec(o);
var s=document.createElement('script');s.defer=true;
s.src=a?'https://'+a[1]+'--aem-apps--adobe-rnd.aem.page/tools/apps/sc-studio/bridge.js'
:x&&x[1]!=='main'?'https://'+x[1]+'--sc-studio--aemxsc.aem.page/bridge.js':'https://main--sc-studio--aemxsc.aem.live/bridge.js';
document.head.appendChild(s);})();`;

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags -- the customer's stylesheet, served as is */}
        <link rel="stylesheet" href="/fs/design3.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/fs/property.css" />
        <script dangerouslySetInnerHTML={{ __html: LOAD_BRIDGE }} />
      </head>
      <body className="ty-b2">{children}</body>
    </html>
  );
}
