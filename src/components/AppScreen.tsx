'use client';

/**
 * The guest app's "Your stay" screen for one property, as a phone-sized web page. Four Seasons'
 * app is native (Swift, Kotlin), which no browser can frame, so this stands in for one screen and
 * says so. It reads the same property and experience records as the website.
 */
import { LABELS } from '@/lib/labels';
import { linked, toExperience, toProperty } from '@/lib/records';
import type { PageProps } from './types';
import useStudioGraph, { field } from './useStudioGraph';

export default function AppScreen({ org, site, tier, locale, base, root, graph: initial }: PageProps) {
  const graph = useStudioGraph(org, site, initial);
  const t = LABELS[locale];
  const propertyRec = graph[root];
  const p = toProperty(propertyRec?.data, base);
  const experiences = linked(graph, p.experiences, 'experience');
  return (
    <div className="fs-appStage" lang={locale}>
      <div className="fs-phone">
        <header className="fs-app-head">
          {/* eslint-disable-next-line @next/next/no-img-element -- the site's own SVG logo, served as is */}
          <img className="fs-app-logo" src="/fs/images/FS_Brand_Logo2.svg" alt="Four Seasons" />
        </header>
        <main className="fs-app-body">
          <p className="fs-app-eyebrow ty-c1">{t.appStay}</p>
          <h1 className="fs-app-title ty-h2" data-content-path={propertyRec?.path} {...field('name', 'Name')}>
            {p.name || (propertyRec ? '' : t.missingRecord[tier])}
          </h1>
          {experiences.length > 0 && (
            <>
              <h2 className="fs-app-section ty-c1">{t.appToday}</h2>
              <ul className="fs-app-list">
                {experiences.map((x) => {
                  const e = toExperience(x.data, base);
                  return (
                    <li key={x.path} className="fs-app-item" data-content-path={x.path}>
                      <span className="fs-app-time ty-b3" {...field('schedule', 'Schedule')}>{e.schedule}</span>
                      <span className="fs-app-name ty-b2" {...field('title', 'Title')}>{e.title}</span>
                      {e.durationMinutes && (
                        <span className="fs-app-chip ty-b3"><span {...field('durationMinutes', 'Duration (minutes)', 'number')}>{e.durationMinutes}</span>{' '}min</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </main>
      </div>
      <p className="fs-appNote ty-b3">{t.appNote}</p>
    </div>
  );
}
