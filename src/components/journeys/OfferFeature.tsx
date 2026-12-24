'use client';

/** An offer record as a split block: image, headline, validity, body, what's included, the CTA. */
import { fieldMarks, hrefOf, recordMarks, toOfferB } from '@/lib/journeys/model';
import { Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

export default function OfferFeature({ path, color, headingLevel = 2 }: { path: string; color?: string; headingLevel?: 1 | 2 }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  if (!rec) return null;
  const o = toOfferB(rec.data, base);
  const H = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section className="offer" aria-labelledby="offer-h" style={passionStyle(color ?? 'var(--color-night)')} {...recordMarks(rec.path)}>
      <div className="wrap offer-grid">
        <div className="offer-media"><Img image={o.image} sizes="(min-width: 1024px) 640px, 92vw" eager={headingLevel === 1} marks={fieldMarks('image', 'Image', { type: 'media' })} /></div>
        <div className="offer-body">
          <H className="offer-title" id="offer-h">
            {headingLevel === 2 ? <a href={hrefOf(path, tier)} {...fieldMarks('headline', 'Headline')}>{o.headline}</a> : <span {...fieldMarks('headline', 'Headline')}>{o.headline}</span>}
          </H>
          {o.validity && <p className="offer-meta" {...fieldMarks('validity', 'Validity')}>{o.validity}</p>}
          {o.body && <p className="offer-text" {...fieldMarks('body', 'Body')}>{o.body}</p>}
          {o.included.length > 0 && (
            <ul className="offer-list">{o.included.map((x, i) => <li key={x} {...fieldMarks(`included/${i}`, 'Included')}>{x}</li>)}</ul>
          )}
          {o.cta.url && <a className="btn btn-primary" href={o.cta.url} {...fieldMarks('cta/label', 'CTA label')}>{o.cta.label || 'Check rates'}</a>}
        </div>
      </div>
    </section>
  );
}
