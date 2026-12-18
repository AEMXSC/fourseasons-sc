/**
 * Experience records as a row of cards under a heading: an offer's experiences, or the other
 * experiences at an experience's hotel. The cards are the records themselves (ExperienceCard).
 */
import type { Labels } from '@/lib/labels';
import type { Tier } from '@/lib/offer';
import type { Rec } from '@/lib/records';
import ExperienceCard from './ExperienceCard';

export default function RelatedExperiences({ id, title, recs, t, tier, base }: {
  id: string; title: string; recs: Rec[]; t: Labels; tier: Tier; base: string;
}) {
  if (recs.length === 0) return null;
  return (
    <section className="fs-section container" aria-labelledby={id}>
      <h2 id={id} className="fs-section-title ty-h2">{title}</h2>
      <div className="fs-cards">
        {recs.map((x) => <ExperienceCard key={x.path} rec={x} t={t} tier={tier} base={base} />)}
      </div>
    </section>
  );
}
