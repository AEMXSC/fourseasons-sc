'use client';

/**
 * One offer record on a Four Seasons offer page: the site's own header, title band, hero,
 * introduction, dates and booking bar, built on fourseasons.com's markup and class names so its
 * stylesheet (public/fs) styles it as is. Framed by SC Studio, it shows the draft as the author
 * types (lib/studio.ts); otherwise it shows the record as previewed or published.
 */
import { useEffect, useState } from 'react';
import { FOOTER_HTML } from '@/lib/footer-html';
import { LABELS } from '@/lib/labels';
import { formatDate, formatNights, toOffer, type Locale, type Tier } from '@/lib/offer';
import { draftFor, isStudioOrigin } from '@/lib/studio';

/**
 * Universal Editor's markers on an element that shows one field of the record (a JSON pointer under
 * data: `cta/label`). Text is edited in place; any other type is selected and edited in the form.
 */
const field = (prop: string, label: string, type = 'text') => ({
  'data-aue-prop': prop, 'data-aue-type': type, 'data-aue-label': label,
});

interface Props {
  org: string;
  site: string;
  path: string;
  tier: Tier;
  locale: Locale;
  base: string; // the site's origin on this tier, for uploaded images
  initial: Record<string, unknown> | null;
}

export default function OfferPage({ org, site, path, tier, locale, base, initial }: Props) {
  const [data, setData] = useState(initial);
  const t = LABELS[locale];
  const offer = toOffer(data, base);

  useEffect(() => {
    if (window.parent === window) return undefined;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== window.parent || !isStudioOrigin(e.origin, window.location.origin)) return;
      const draft = draftFor(e.data, org, site, path);
      if (draft) setData(draft);
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'structured-content-ready' }, '*'); // carries no data
    return () => window.removeEventListener('message', onMessage);
  }, [org, site, path]);

  return (
    <div lang={locale}>
      <nav aria-label="Top Navigation" className="Navigation Navigation--isPropertyNav">
        <div className="Navigation-lg nav-lg is-StickExpanded">
          <div className="Navigation-background">
            <div className="Navigation-background-blur">
              <div className="Navigation-topBar">
                <a className="CTA CTA--text--light Navigation-link" href="https://www.fourseasons.com/find_a_hotel_or_resort/">All Hotels and Resorts</a>
                <span className="CTA CTA--text--light Navigation-link">{t.language}</span>
              </div>
              <div className="Navigation-bar">
                <a href="https://www.fourseasons.com/" className="Navigation-logoContainer">
                  <div className="Navigation-logo"><span className="visuallyhidden">Four Seasons</span></div>
                </a>
                <div className="Navigation-linksContainer">
                  <a className="CTA CTA--text--light Navigation-pageName ty-h2" href="https://www.fourseasons.com/toronto/">{t.property}</a>
                  <div className="Navigation-links">
                    <div className="Navigation-mainLinksContainer" role="navigation" aria-label="Main Links Navigation">
                      <ul className="Navigation-mainLinks">
                        {t.nav.map((label) => (
                          <li key={label} className="NavigationItem NavigationItem--collapsed NavigationItem--mainLink">
                            <div className={`NavigationItem-link${label === t.offers ? ' NavigationItem-link--activeCategory' : ''}`}>
                              <span className="CTA CTA--text--light">{label}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="Navigation-ctaGroup">
                  <a className="CTA CTA--secondary--light Navigation-cta" href={offer.cta.url || undefined}>{t.checkRates}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="Navigation-bodySpacer Navigation-bodySpacer--expanded" />

      {/* The record, marked as Universal Editor marks content, for SC Studio's bridge (layout.tsx):
          a click in a field's form reveals it here, and the visual editor edits it in place. */}
      <div data-content-path={path}>
      <div className="StandardHero StandardHero--dark" role="banner">
        <div className="StandardHero-title container">
          <span className="StandardHero-breadcrumb CTA CTA--underlined--dark ty-h4">{t.offers}</span>
          <div className="Heading StandardHero-heading">
            <h1 className="Heading-title ty-h1" {...field('headline', 'Headline')}>{offer.headline || (data ? '' : t.missing[tier])}</h1>
          </div>
        </div>
        {offer.image.src && (
          <div className="Hero StandardHero-hero">
            <div className="BackgroundImage Hero-backgroundImage">
              <picture className="BackgroundImage-picture">
                <img className="BackgroundImage-img" src={offer.image.src} alt={offer.image.alt} {...field('image', 'Image', 'media')} />
              </picture>
            </div>
          </div>
        )}
      </div>

      <div id="main" className="main" role="main">
        <div className="BodySection BodySection--dark BodySection--hero-top-padding">
          <div className="OfferDescriptionAndBooking SpacedComponent">
            {offer.body && (
              <div className="Introduction container OfferDescriptionAndBooking-intro">
                <div className="row">
                  <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2 offset-xl-3 col-xl-6">
                    <div className="normal Introduction-text ty-b2" {...field('body', 'Body')}>{offer.body}</div>
                  </div>
                </div>
              </div>
            )}
            {(offer.ends || offer.minimumStay) && (
              <div className="TableList OfferDescriptionAndBooking-table">
                <div className="container">
                  <div className="row">
                    <div className="col-sm-12 col-md-10 offset-md-1">
                      <div className="TableList TableList-table">
                        <div className="TableList-container TableList-container--dark">
                          <div className="row">
                            <dl className="TableList-items col-sm-12">
                              {offer.ends && (
                                <>
                                  <div className="TableList-item">
                                    <dt className="TableList-item-title ty-c1">{t.ends}</dt>
                                    <dd className="TableList-item-description">
                                      {/* shown formatted, so selected (not typed in) in the visual editor */}
                                      <span className="TableList-item-description-text ty-c1" {...field('ends', 'Offer ends', 'date')}>{formatDate(offer.ends, locale)}</span>
                                    </dd>
                                  </div>
                                  <div className="TableList-item-disclaimer ty-b3">{t.disclaimer}</div>
                                </>
                              )}
                              {offer.minimumStay && (
                                <div className="TableList-item">
                                  <dt className="TableList-item-title ty-c1">{t.minimumStay}</dt>
                                  <dd className="TableList-item-description">
                                    <span className="TableList-item-description-text ty-c1" {...field('minimumStay', 'Minimum stay (nights)', 'number')}>{formatNights(offer.minimumStay, locale)}</span>
                                  </dd>
                                </div>
                              )}
                            </dl>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="ContactBar SpacedComponent container OfferDescriptionAndBooking-contact">
              <div className="row">
                <div className="col-sm-10 offset-sm-1 col-md-12 offset-md-start col-lg-10 offset-lg-1">
                  <div className="ContactBar-container ContactBar-container--dark">
                    <span className="ContactBar-title ty-h4">{t.book}</span>
                    <a className="CTA CTA--primary--light ContactBar-cta CTA--small" href={offer.cta.url || undefined} {...field('cta/label', 'Button label')}>
                      {offer.cta.label || t.checkRates}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {offer.included.length > 0 && (
          <div className="BodySection BodySection--light">
            <div className="OfferDetailsList">
              <div className="OfferDetailsList-inclusions">
                <div className="BulletedList container SpacedComponent">
                  <div>
                    <div className="BulletedList-separator col-lg-10 offset-lg-1" />
                    <div className="row">
                      <div className="col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
                        <div className="BulletedList-body" {...field('included', 'Included', 'list')}>
                          <div className="Heading BulletedList-heading"><h2 className="Heading-title ty-c1">{t.included}</h2></div>
                          <ul className="BulletedList-list">
                            {offer.included.map((item) => <li key={item} className="BulletedList-item">{item}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="BulletedList-separator col-lg-10 offset-lg-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </div>
  );
}
