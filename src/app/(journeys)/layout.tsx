import type { Metadata, Viewport } from 'next';
import { LOAD_BRIDGE } from '@/lib/bridge';
import { SITE } from '@/lib/journeys/data';
import './journeys.css';

// Concept B (Journeys): the same aemxsc/fourseasons records as the EDS site, on a React front end
// with its own design and structure. See README.md.
export const metadata: Metadata = {
  title: 'Four Seasons Journeys (demo)',
  description: 'Adobe demo: a React front end on the AEM structured content of the Four Seasons RFP demo site. Not affiliated with Four Seasons.',
  robots: { index: false, follow: false },
  // the site the records live in, for SC Studio's bridge
  other: { 'sc:site': `${SITE.org}/${SITE.site}` },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFFFFF' };

export default function JourneysLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/journeys/fonts/LibreCaslonDisplay-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/journeys/fonts/Jost-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: LOAD_BRIDGE }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
