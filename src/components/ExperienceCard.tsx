/**
 * One experience record as a card, wherever a page lists it (property page, campaign page). The
 * card carries the experience's own record path, so SC Studio's draft of the experience updates
 * every card as the author types, and a click on a field selects the experience record.
 */
import type { Labels } from '@/lib/labels';
import type { Tier } from '@/lib/offer';
import { toExperience, type Rec } from '@/lib/records';
import { field } from './useStudioGraph';

export const hrefFor = (path: string, tier: Tier) => `/?path=${encodeURIComponent(path)}${tier === 'live' ? '&tier=live' : ''}`;

export default function ExperienceCard({ rec, t, tier, base }: { rec: Rec; t: Labels; tier: Tier; base: string }) {
  const x = toExperience(rec.data, base);
  return (
    <article className="fs-card" data-content-path={rec.path}>
      {x.image.src
        // eslint-disable-next-line @next/next/no-img-element -- record images come from AEM or Bynder hosts as is
        ? <img className="fs-card-image" src={x.image.src} alt={x.image.alt} {...field('image', 'Image', 'media')} />
        : <div className="fs-card-image fs-card-image--empty" aria-hidden="true" {...field('image', 'Image', 'media')} />}
      <div className="fs-card-body">
        {x.category && <span className="fs-card-tag ty-c1">{x.category}</span>}
        <h3 className="fs-card-title ty-h3"><a href={hrefFor(rec.path, tier)} {...field('title', 'Title')}>{x.title}</a></h3>
        <dl className="fs-card-meta ty-b3">
          {x.durationMinutes && (
            // only the number is the field, so an in-place edit never writes "min" into it
            <div><dt>{t.duration}</dt><dd><span {...field('durationMinutes', 'Duration (minutes)', 'number')}>{x.durationMinutes}</span>{' '}min</dd></div>
          )}
          {x.schedule && <div><dt>{t.schedule}</dt><dd {...field('schedule', 'Schedule')}>{x.schedule}</dd></div>}
        </dl>
      </div>
    </article>
  );
}
