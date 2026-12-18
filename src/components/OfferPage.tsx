'use client';

/**
 * One offer record on a Four Seasons offer page: the site's own header, title band, hero,
 * introduction, dates and booking bar, built on fourseasons.com's markup and class names so its
 * stylesheet (public/fs) styles it as is. An offer that includes experiences lists them from the
 * experience records, so their duration is never typed twice. Framed by SC Studio, it shows the
 * draft of whichever of its records the author is editing (useStudioGraph).
 */
import { LABELS } from '@/lib/labels';
import { formatDate, formatNights, toOffer } from '@/lib/offer';
import { linked, toExperience, toProperty } from '@/lib/records';
import { Footer, PropertyNav } from './Chrome';
import RelatedExperiences from './RelatedExperiences';
import type { PageProps } from './types';
import useStudioGraph, { field } from './useStudioGraph';

export default function OfferPage({ org, site, tier, locale, base, root, graph: initial }: PageProps) {
  const graph = useStudioGraph(org, site, initial);
  const rec = graph[root];
  const data = rec?.data ?? null;
  const path = rec?.path ?? root;
  const t = LABELS[locale];
  const offer = toOffer(data, base);
  const experiences = linked(graph, offer.experiences, 'experience');
  const firstProperty = experiences.map((x) => graph[toExperience(x.data).property]).find(Boolean);
  const propertyName = firstProperty ? toProperty(firstProperty.data).name : '';

  return (
    <div lang={locale}>
      <PropertyNav t={t} propertyName={propertyName} active={t.offers} ctaUrl={offer.cta.url} />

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
        {(offer.included.length > 0 || experiences.length > 0) && (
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
                            {experiences.map((x) => {
                              const e = toExperience(x.data);
                              return (
                                // the experience's own record: its draft updates this line as the author types
                                <li key={x.path} className="BulletedList-item" data-content-path={x.path}>
                                  <span {...field('title', 'Title')}>{e.title}</span>
                                  {e.durationMinutes && <>, <span {...field('durationMinutes', 'Duration (minutes)', 'number')}>{e.durationMinutes}</span>{'\u00a0'}min</>}
                                  {e.schedule && <>, <span {...field('schedule', 'Schedule')}>{e.schedule}</span></>}
                                </li>
                              );
                            })}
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
        {experiences.length > 0 && (
          <div className="BodySection BodySection--light">
            <RelatedExperiences id="offer-experiences-h" title={t.inThisOffer} recs={experiences} t={t} tier={tier} base={base} />
          </div>
        )}
      </div>
      </div>

      <Footer />
    </div>
  );
}
