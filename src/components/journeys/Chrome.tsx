/**
 * Concept B's header (the passions are the navigation), footer, breadcrumb and image.
 * The footer links are fourseasons.com's, as captured.
 */
import type { Offer, Tier } from '@/lib/offer';
import { PASSIONS } from '@/lib/journeys/passions';
import { passionHref, rendition } from '@/lib/journeys/model';

export const BOOK_URL = 'https://reservations.fourseasons.com/en?cawConfig.customBooker=true';
export const CHAT_URL = 'https://www.fourseasons.com/mobileapp/';

export function Header({ tier, active }: { tier: Tier; active?: string }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={passionHref(null, tier)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/journeys/logo-night.svg" width={220} height={102} alt="Four Seasons Hotels and Resorts, home" />
        </a>
        <nav className="nav" aria-label="Passions">
          {PASSIONS.map((p) => (
            <a key={p.id} href={passionHref(p.id, tier)} style={{ '--p': p.color } as React.CSSProperties} aria-current={active === p.id ? 'page' : undefined}>{p.name}</a>
          ))}
        </nav>
        <div className="header-actions"><a className="btn btn-primary" href={BOOK_URL}>Check rates</a></div>
      </div>
    </header>
  );
}

const FOOTER: [string, [string, string][]][] = [
  ['About', [['About Us', 'https://www.fourseasons.com/about_four_seasons/'], ['Four Seasons for Good', 'https://www.fourseasons.com/landing-pages/corporate/esg/'], ['Careers', 'https://careers.fourseasons.com'], ['Contact Us', 'https://www.fourseasons.com/contact-us/']]],
  ['Reservations', [['Request an Invoice', 'https://www.fourseasons.com/folio-request/'], ['Find a Reservation', 'https://reservations.fourseasons.com/find-reservations'], ['Email Preferences', 'https://www.fourseasons.com/email-sign-up/']]],
  ['News', [['Press Room', 'https://press.fourseasons.com/'], ['New Openings', 'https://www.fourseasons.com/newopenings/'], ['Magazine', 'https://www.fourseasons.com/magazine/']]],
  ['More', [['Shop', 'https://shop.fourseasons.com/'], ['Private Jet', 'https://www.fourseasons.com/privatejet/'], ['Yachts', 'https://www.fourseasonsyachts.com/'], ['Residences', 'https://www.fourseasons.com/residences/private_residences/'], ['Gift Cards', 'https://fourseasons.buyatab.com/custom/fourseasons/giftcard/']]],
];
const LEGAL: [string, string][] = [['Legal Notice', 'https://www.fourseasons.com/legal/'], ['Privacy Notice', 'https://www.fourseasons.com/privacy/'], ['Do Not Sell My Personal Information', 'https://www.fourseasons.com/content/fshr/pages/en/do-not-sell-my-personal-information'], ['Accessibility Policy', 'https://www.fourseasons.com/legal/accessibility-policy/']];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="footer-brand"><img src="/journeys/logo.svg" width={220} height={102} alt="Four Seasons Hotels and Resorts" loading="lazy" /></div>
          {FOOTER.map(([h, links]) => (
            <nav key={h} className="footer-col" aria-labelledby={`f-${h.toLowerCase()}`}>
              <h2 id={`f-${h.toLowerCase()}`}>{h}</h2>
              <ul>{links.map(([t, u]) => <li key={t}><a href={u}>{t}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-base">
          <ul className="legal" aria-label="Legal">{LEGAL.map(([t, u]) => <li key={t}><a href={u}>{t}</a></li>)}</ul>
          <p className="copy">Adobe demo on AEM structured content. Not affiliated with Four Seasons.</p>
        </div>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items }: { items: [string, string | null][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([t, u]) => (u ? <li key={t}><a href={u}>{t}</a></li> : <li key={t} aria-current="page">{t}</li>))}
      </ol>
    </nav>
  );
}

/** A record image at display sizes; a plain block when the record has none. */
export function Img({ image, sizes, eager = false, ratio = '4/3', marks }: { image: Offer['image']; sizes: string; eager?: boolean; ratio?: string; marks?: Record<string, string> }) {
  if (!image.src) return <div className="img-none" style={{ aspectRatio: ratio }} {...marks} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={rendition(image.src, 750)}
      srcSet={[480, 750, 1200].map((w) => `${rendition(image.src, w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={750}
      height={563}
      alt={image.alt}
      style={{ aspectRatio: ratio }}
      {...(eager ? { loading: 'eager', fetchPriority: 'high' } : { loading: 'lazy', decoding: 'async' })}
      {...marks}
    />
  );
}

/** The passion colour for a block, as the --p custom property. */
export const passionStyle = (color?: string) => (color ? { '--p': color } as React.CSSProperties : undefined);
