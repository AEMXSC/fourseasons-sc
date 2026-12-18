'use client';

/**
 * An experience record as its own page: the record's preview in SC Studio, and where the cards
 * link. Duration, schedule and hotel sit in the site's table list, as the offer page's dates do.
 */
import { LABELS } from '@/lib/labels';
import { linked, toExperience, toProperty } from '@/lib/records';
import { Footer, Intro, PropertyNav, TitleHero } from './Chrome';
import { hrefFor } from './ExperienceCard';
import RelatedExperiences from './RelatedExperiences';
import type { PageProps } from './types';
import useStudioGraph, { field } from './useStudioGraph';

export default function ExperiencePage({ org, site, tier, locale, base, root, graph: initial }: PageProps) {
  const graph = useStudioGraph(org, site, initial);
  const t = LABELS[locale];
  const rec = graph[root];
  const x = toExperience(rec?.data, base);
  const propertyRec = x.property ? graph[x.property] : undefined;
  const property = toProperty(propertyRec?.data, base);
  const others = linked(graph, property.experiences, 'experience').filter((e) => e.path !== rec?.path);
  const rows: [string, React.ReactNode][] = [];
  if (x.durationMinutes) rows.push([t.duration, <span key="d"><span {...field('durationMinutes', 'Duration (minutes)', 'number')}>{x.durationMinutes}</span>{' '}min</span>]);
  if (x.schedule) rows.push([t.schedule, <span key="s" {...field('schedule', 'Schedule')}>{x.schedule}</span>]);
  if (property.name && propertyRec) rows.push([t.hotel, <a key="h" className="CTA CTA--underlined--light" href={hrefFor(propertyRec.path, tier)}>{property.name}</a>]);
  return (
    <div lang={locale}>
      <PropertyNav t={t} propertyName={property.name} active={t.experiences} ctaUrl={property.bookingUrl} />
      <div data-content-path={rec?.path}>
        <TitleHero
          breadcrumb={t.experiences}
          title={x.title || (rec ? '' : t.missingRecord[tier])}
          titleField={field('title', 'Title')}
          image={x.image}
          imageField={field('image', 'Image', 'media')}
        />
        <div id="main" className="main" role="main">
          <div className="BodySection BodySection--dark BodySection--hero-top-padding">
            {x.summary && <Intro fieldProps={field('summary', 'Summary')}>{x.summary}</Intro>}
            {rows.length > 0 && (
              <div className="TableList container">
                <div className="row">
                  <div className="col-sm-12 col-md-10 offset-md-1">
                    <div className="TableList-container TableList-container--dark">
                      <dl className="TableList-items">
                        {rows.map(([label, value]) => (
                          <div key={label} className="TableList-item">
                            <dt className="TableList-item-title ty-c1">{label}</dt>
                            <dd className="TableList-item-description"><span className="TableList-item-description-text ty-c1">{value}</span></dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {x.bookingUrl && (
              <div className="ContactBar SpacedComponent container">
                <div className="ContactBar-container ContactBar-container--dark">
                  <span className="ContactBar-title ty-h4">{x.title}</span>
                  <a className="CTA CTA--primary--light ContactBar-cta CTA--small" href={x.bookingUrl}>{t.reserve}</a>
                </div>
              </div>
            )}
          </div>
          {others.length > 0 && (
            <div className="BodySection BodySection--light">
              <RelatedExperiences id="more-experiences-h" title={`${t.moreAt} ${property.name}`} recs={others} t={t} tier={tier} base={base} />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
