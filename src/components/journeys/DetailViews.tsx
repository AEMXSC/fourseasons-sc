'use client';

/**
 * An experience or a restaurant as its own page: a band in its passion colour, the image beside
 * a fact list from the record, then more of the same passion.
 */
import { passionOf } from '@/lib/journeys/passions';
import {
  fieldMarks, formatMinutes, formatPrice, hrefOf, passionHref, recordMarks, toExperienceB, toPropertyB, toRestaurant,
} from '@/lib/journeys/model';
import { PassionCard } from './Cards';
import { Breadcrumb, CHAT_URL, Footer, Header, Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

type Fact = [string, React.ReactNode, string?];

function Detail({ path, title, titleField, summary, image, facts, lists, actions, related, relatedTitle, propertyPath, passionId }: {
  path: string; title: string; titleField: string; summary: string; image: React.ComponentProps<typeof Img>['image'];
  facts: Fact[]; lists: [string, string, string[]][]; actions: React.ReactNode; related: string[]; relatedTitle: string;
  propertyPath: string; passionId?: string;
}) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  const passion = passionOf(rec?.schemaName ?? '', passionId);
  const prop = toPropertyB(graph[propertyPath]?.data, base);
  const crumbs: [string, string | null][] = [['Four Seasons', passionHref(null, tier)]];
  if (passion) crumbs.push([passion.name, passionHref(passion.id, tier)]);
  if (prop.name) crumbs.push([prop.city || prop.name, hrefOf(propertyPath, tier)]);
  crumbs.push([title, null]);
  return (
    <>
      <Header tier={tier} active={passion?.id} />
      <main id="main" style={passionStyle(passion?.color)}>
        <div {...(rec ? recordMarks(rec.path) : {})}>
          <section className="band">
            <div className="wrap">
              <Breadcrumb items={crumbs} />
              <div className="band-body">
                <h1 className="cover" {...fieldMarks(titleField, titleField === 'name' ? 'Name' : 'Title')}>{title || 'This record is not published yet.'}</h1>
                {passion && <span className="tag">{passion.name}</span>}
                {summary && <p className="deck" {...fieldMarks('summary', 'Summary')}>{summary}</p>}
              </div>
            </div>
          </section>
          <section className="detail">
            <div className="wrap detail-grid">
              <div><Img image={image} sizes="(min-width: 1024px) 720px, 92vw" eager marks={fieldMarks('image', 'Image', { type: 'media' })} /></div>
              <div>
                {facts.length > 0 && (
                  <dl className="facts">
                    {facts.map(([dt, dd, cls]) => <div key={dt} className={`fact ${cls ?? ''}`}><dt>{dt}</dt><dd>{dd}</dd></div>)}
                  </dl>
                )}
                {lists.map(([label, pointer, items]) => items.length > 0 && (
                  <div key={pointer} className="fact-list">
                    <h2 className="label">{label}</h2>
                    <ul>{items.map((x, i) => <li key={x} {...fieldMarks(`${pointer}/${i}`, label)}>{x}</li>)}</ul>
                  </div>
                ))}
                <div className="actions">{actions}</div>
              </div>
            </div>
          </section>
        </div>
        {related.length > 0 && (
          <section className="related" aria-labelledby="rel-h">
            <div className="wrap">
              <h2 className="headline" id="rel-h">{relatedTitle}</h2>
              <div className="cards">{related.map((x) => <PassionCard key={x} path={x} />)}</div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export function ExperienceView({ path, related }: { path: string; related: string[] }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const x = toExperienceB(graph[path]?.data, base);
  const prop = toPropertyB(graph[x.property]?.data, base);
  const facts: Fact[] = [];
  if (x.durationMinutes) facts.push(['Duration', <span key="d" className="num" {...fieldMarks('durationMinutes', 'Duration (minutes)', { type: 'number', edit: false })}>{formatMinutes(x.durationMinutes)}</span>, 'fact-lead']);
  if (x.schedule) facts.push(['When', <span key="s" {...fieldMarks('schedule', 'Schedule')}>{x.schedule}</span>]);
  if (x.price) facts.push(['Price', <span key="p" className="num" {...fieldMarks('price/amount', 'Price', { type: 'number', edit: false })}>{formatPrice(x.price)}</span>]);
  if (prop.name) facts.push(['Where', <a key="w" href={hrefOf(x.property, tier)}>{prop.name}</a>]);
  return (
    <Detail
      path={path} title={x.title} titleField="title" summary={x.summary} image={x.image} facts={facts}
      lists={[['Included', 'included', x.included], ['What to bring', 'whatToBring', x.whatToBring]]}
      actions={<>
        {x.bookingUrl && <a className="btn btn-primary" href={x.bookingUrl}>Reserve</a>}
        <a className="text-action" href={CHAT_URL}>Chat with the team</a>
        {x.cancellationPolicy && <p className="policy" {...fieldMarks('cancellationPolicy', 'Cancellation policy')}>{x.cancellationPolicy}</p>}
      </>}
      related={related} relatedTitle="You may also like" propertyPath={x.property} passionId={x.category}
    />
  );
}

export function RestaurantView({ path, related }: { path: string; related: string[] }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const r = toRestaurant(graph[path]?.data, base);
  const prop = toPropertyB(graph[r.property]?.data, base);
  const facts: Fact[] = r.hours.map((h, i) => [h.label || 'Hours', <span key={i} {...fieldMarks(`hours/${i}/value`, `${h.label || 'Hours'} hours`)}>{h.value}</span>]);
  if (prop.name) facts.push(['Where', <a key="w" href={hrefOf(r.property, tier)}>{prop.name}</a>]);
  return (
    <Detail
      path={path} title={r.name} titleField="name" summary={r.summary} image={r.image} facts={facts} lists={[]}
      actions={<>
        {r.bookingUrl && <a className="btn btn-primary" href={r.bookingUrl}>Reserve</a>}
        {r.menuUrl && <a className="text-action" href={r.menuUrl}>Menu</a>}
      </>}
      related={related} relatedTitle={prop.name ? `More at ${prop.name}` : 'You may also like'} propertyPath={r.property}
    />
  );
}
