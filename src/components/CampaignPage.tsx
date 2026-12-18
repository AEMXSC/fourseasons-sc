'use client';

/**
 * A campaign record as a campaign page: the message, then each participating property with its
 * wellness experiences (the listing in the demo plan), then the featured offers. Every property
 * and experience shown is its own record, read through the campaign's references.
 */
import { LABELS } from '@/lib/labels';
import { formatDate, toOffer } from '@/lib/offer';
import { linked, toCampaign, toExperience, toProperty } from '@/lib/records';
import { Footer, Intro, PropertyNav, TitleHero } from './Chrome';
import ExperienceCard, { hrefFor } from './ExperienceCard';
import type { PageProps } from './types';
import useStudioGraph, { field } from './useStudioGraph';

export default function CampaignPage({ org, site, tier, locale, base, root, graph: initial }: PageProps) {
  const graph = useStudioGraph(org, site, initial);
  const t = LABELS[locale];
  const rec = graph[root];
  const c = toCampaign(rec?.data, base);
  const properties = linked(graph, c.properties, 'property');
  const offers = linked(graph, c.featuredOffers, 'offer');
  return (
    <div lang={locale}>
      <PropertyNav t={t} propertyName={c.name} active="" />
      <div data-content-path={rec?.path}>
        <TitleHero
          breadcrumb={c.ends ? `${t.campaignEnds} ${formatDate(c.ends, locale)}` : t.experiences}
          title={c.name || (rec ? '' : t.missingRecord[tier])}
          titleField={field('name', 'Name')}
          image={c.image}
          imageField={field('image', 'Image', 'media')}
        />
        <div id="main" className="main" role="main">
          <div className="BodySection BodySection--dark BodySection--hero-top-padding">
            {c.messaging && <Intro fieldProps={field('messaging', 'Messaging')}>{c.messaging}</Intro>}
          </div>
        </div>
      </div>
      {properties.length > 0 && (
        <section className="fs-section container" aria-labelledby="participating-h">
          <h2 id="participating-h" className="fs-section-title ty-c1">{t.participating}</h2>
          {properties.map((prop) => {
            const p = toProperty(prop.data, base);
            const all = linked(graph, p.experiences, 'experience');
            const wellness = all.filter((x) => toExperience(x.data).category === 'wellness');
            return (
              <div key={prop.path} className="fs-campaignProperty">
                <div className="fs-campaignProperty-head" data-content-path={prop.path}>
                  <h3 className="ty-h2"><a href={hrefFor(prop.path, tier)} {...field('name', 'Name')}>{p.name}</a></h3>
                  {p.city && <span className="ty-c1" {...field('city', 'City')}>{p.city}</span>}
                </div>
                <div className="fs-cards">
                  {(wellness.length ? wellness : all).map((x) => <ExperienceCard key={x.path} rec={x} t={t} tier={tier} base={base} />)}
                </div>
              </div>
            );
          })}
        </section>
      )}
      {offers.length > 0 && (
        <section className="fs-section container" aria-labelledby="offers-h">
          <h2 id="offers-h" className="fs-section-title ty-c1">{t.featuredOffers}</h2>
          <ul className="fs-offerLinks">
            {offers.map((o) => {
              const offer = toOffer(o.data, base);
              return (
                <li key={o.path} data-content-path={o.path}>
                  <a className="ty-h3" href={hrefFor(o.path, tier)} {...field('headline', 'Headline')}>{offer.headline}</a>
                  {offer.ends && <span className="ty-b3"> · {t.campaignEnds} {formatDate(offer.ends, locale)}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <Footer />
    </div>
  );
}
