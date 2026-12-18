'use client';

/**
 * A property record as a Four Seasons property page: title band, introduction, amenities and its
 * experiences as cards. The cards are the experience records themselves, so editing an experience
 * in SC Studio updates this page as the author types.
 */
import { LABELS } from '@/lib/labels';
import { linked, toExperience, toProperty } from '@/lib/records';
import { Footer, Intro, PropertyNav, TitleHero } from './Chrome';
import ExperienceCard from './ExperienceCard';
import Gallery from './Gallery';
import type { PageProps } from './types';
import useStudioGraph, { field } from './useStudioGraph';

export default function PropertyPage({ org, site, tier, locale, base, root, graph: initial }: PageProps) {
  const graph = useStudioGraph(org, site, initial);
  const t = LABELS[locale];
  const rec = graph[root];
  const p = toProperty(rec?.data, base);
  const experiences = linked(graph, p.experiences, 'experience');
  const gallery = [
    ...(rec ? [{ path: rec.path, ...p.image, caption: p.name }] : []),
    ...experiences.map((x) => { const e = toExperience(x.data, base); return { path: x.path, ...e.image, caption: e.title }; }),
  ];
  return (
    <div lang={locale}>
      <PropertyNav t={t} propertyName={p.name} active={t.overview} ctaUrl={p.bookingUrl} />
      <div data-content-path={rec?.path}>
        <TitleHero
          breadcrumb={[p.city, p.country].filter(Boolean).join(', ') || t.overview}
          title={p.name || (rec ? '' : t.missingRecord[tier])}
          titleField={field('name', 'Name')}
          image={p.image}
          imageField={field('image', 'Image', 'media')}
        />
        <div id="main" className="main" role="main">
          <div className="BodySection BodySection--dark BodySection--hero-top-padding">
            {p.summary && <Intro fieldProps={field('summary', 'Summary')}>{p.summary}</Intro>}
          </div>
          <Gallery items={gallery} t={t} />
          {experiences.length > 0 && (
            <section className="fs-section container" aria-labelledby="experiences-h">
              <h2 id="experiences-h" className="fs-section-title ty-h2">{t.experiences}</h2>
              <div className="fs-cards">
                {experiences.map((x) => <ExperienceCard key={x.path} rec={x} t={t} tier={tier} base={base} />)}
              </div>
            </section>
          )}
          {p.amenities.length > 0 && (
            <section className="fs-section container" aria-labelledby="amenities-h">
              <h2 id="amenities-h" className="fs-section-title ty-c1">{t.amenities}</h2>
              <ul className="fs-amenities ty-b2" {...field('amenities', 'Amenities', 'list')}>
                {p.amenities.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
