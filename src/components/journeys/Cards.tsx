'use client';

/**
 * One card per model, the same on every page that shows the record (passion, property, home,
 * related). The whole card is one link; the passion colour is the rule above it.
 */
import { passionOf } from '@/lib/journeys/passions';
import {
  fieldMarks, formatMinutes, formatPrice, hrefOf, recordMarks, toExperienceB, toOfferB, toPropertyB, toRestaurant,
} from '@/lib/journeys/model';
import { Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

export const CARD_SIZES = '(min-width: 1024px) 400px, (min-width: 700px) 45vw, 88vw';

export function ExperienceCard({ path }: { path: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  if (!rec) return null;
  const x = toExperienceB(rec.data, base);
  const passion = passionOf('experience', x.category);
  const city = x.property ? toPropertyB(graph[x.property]?.data, base).city : '';
  return (
    <article className="xcard" style={passionStyle(passion?.color)} {...recordMarks(rec.path)}>
      <Img image={x.image} sizes={CARD_SIZES} marks={fieldMarks('image', 'Image', { type: 'media' })} />
      <div className="xcard-body">
        <h3 className="xcard-title"><a href={hrefOf(path, tier)} {...fieldMarks('title', 'Title')}>{x.title}</a></h3>
        <p className="xcard-meta">
          {[city,
            x.durationMinutes ? <span key="d" className="num" {...fieldMarks('durationMinutes', 'Duration (minutes)', { type: 'number', edit: false })}>{formatMinutes(x.durationMinutes)}</span> : null,
            x.price ? <span key="p" className="num" {...fieldMarks('price/amount', 'Price', { type: 'number', edit: false })}>{formatPrice(x.price)}</span> : null,
          ].filter(Boolean).flatMap((part, i) => (i ? [' · ', part] : [part]))}
        </p>
        {passion && <span className="tag">{passion.name}</span>}
      </div>
    </article>
  );
}

export function RestaurantCard({ path }: { path: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  if (!rec) return null;
  const r = toRestaurant(rec.data, base);
  const city = r.property ? toPropertyB(graph[r.property]?.data, base).city : '';
  const hours = r.hours.map((h) => h.label).filter(Boolean).join(', ');
  return (
    <article className="xcard" style={passionStyle(passionOf('restaurant')?.color)} {...recordMarks(rec.path)}>
      <Img image={r.image} sizes={CARD_SIZES} marks={fieldMarks('image', 'Image', { type: 'media' })} />
      <div className="xcard-body">
        <h3 className="xcard-title"><a href={hrefOf(path, tier)} {...fieldMarks('name', 'Name')}>{r.name}</a></h3>
        <p className="xcard-meta">{[city, hours].filter(Boolean).join(' · ')}</p>
        <span className="tag">Culinary</span>
      </div>
    </article>
  );
}

/** An experience or a restaurant, by its model. */
export function PassionCard({ path }: { path: string }) {
  const graph = useRecords();
  return graph[path]?.schemaName === 'restaurant' ? <RestaurantCard path={path} /> : <ExperienceCard path={path} />;
}

export function PropertyCard({ path }: { path: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  if (!rec) return null;
  const p = toPropertyB(rec.data, base);
  return (
    <article className="xcard pcard" {...recordMarks(rec.path)}>
      <Img image={p.image} sizes={CARD_SIZES} marks={fieldMarks('image', 'Image', { type: 'media' })} />
      <div className="xcard-body">
        <h3 className="xcard-title"><a href={hrefOf(path, tier)} {...fieldMarks('name', 'Name')}>{p.name}</a></h3>
        <p className="xcard-meta"><span {...fieldMarks('city', 'City')}>{p.city}</span>{p.country && ' · '}<span {...fieldMarks('country', 'Country')}>{p.country}</span></p>
      </div>
    </article>
  );
}

export function OfferCard({ path }: { path: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  if (!rec) return null;
  const o = toOfferB(rec.data, base);
  return (
    <article className="xcard pcard" {...recordMarks(rec.path)}>
      <Img image={o.image} sizes={CARD_SIZES} marks={fieldMarks('image', 'Image', { type: 'media' })} />
      <div className="xcard-body">
        <h3 className="xcard-title"><a href={hrefOf(path, tier)} {...fieldMarks('headline', 'Headline')}>{o.headline}</a></h3>
        {o.validity && <p className="xcard-meta" {...fieldMarks('validity', 'Validity')}>{o.validity}</p>}
      </div>
    </article>
  );
}
