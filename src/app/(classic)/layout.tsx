import type { Metadata, Viewport } from 'next';
import { LOAD_BRIDGE } from '@/lib/bridge';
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
