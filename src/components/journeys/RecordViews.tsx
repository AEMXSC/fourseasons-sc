'use client';

/** An offer and a campaign as their own pages. */
import { passionById } from '@/lib/journeys/passions';
import { fieldMarks, hrefOf, passionHref, recordMarks, toOfferB, toPropertyB } from '@/lib/journeys/model';
import { formatDate } from '@/lib/offer';
import { toCampaign } from '@/lib/records';
import { ExperienceCard, OfferCard, PropertyCard } from './Cards';
import { Breadcrumb, CHAT_URL, Footer, Header, Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';
import OfferFeature from './OfferFeature';

export function OfferView({ path, related }: { path: string; related: string[] }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const o = toOfferB(graph[path]?.data, base);
  const prop = toPropertyB(graph[o.property]?.data, base);
  const crumbs: [string, string | null][] = [['Four Seasons', passionHref(null, tier)]];
  if (prop.name) crumbs.push([prop.city || prop.name, hrefOf(o.property, tier)]);
  crumbs.push([o.headline || 'Offer', null]);
  return (
    <>
      <Header tier={tier} />
      <main id="main">
        <div className="wrap"><Breadcrumb items={crumbs} /></div>
        {graph[path] ? <OfferFeature path={path} headingLevel={1} /> : <div className="wrap"><h1 className="display">This offer is not published yet.</h1></div>}
        {related.length > 0 && (
          <section className="dest" aria-labelledby="more-h">
            <div className="wrap">
              <div className="sec-head"><h2 className="headline" id="more-h">{prop.name ? `More offers at ${prop.name}` : 'More offers'}</h2></div>
              <div className="cards">{related.map((x) => <OfferCard key={x} path={x} />)}</div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export function CampaignView({ path, journey }: { path: string; journey: string[] }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  const c = toCampaign(rec?.data, base);
  const wellness = passionById('wellness');
  return (
    <>
      <Header tier={tier} />
      <main id="main" style={passionStyle(wellness?.color)}>
        <section className="prop-cover" {...(rec ? recordMarks(rec.path) : {})}>
          <div className="wrap">
            <Breadcrumb items={[['Four Seasons', passionHref(null, tier)], [c.name || 'Campaign', null]]} />
            <div className="prop-head">
              <h1 className="display" {...fieldMarks('name', 'Name')}>{c.name || 'This campaign is not published yet.'}</h1>
              {c.messaging && <p className="deck" {...fieldMarks('messaging', 'Messaging')}>{c.messaging}</p>}
              {c.starts && c.ends && <p className="prop-place num"><span {...fieldMarks('starts', 'Starts', { type: 'date', edit: false })}>{formatDate(c.starts, 'en')}</span> to <span {...fieldMarks('ends', 'Ends', { type: 'date', edit: false })}>{formatDate(c.ends, 'en')}</span></p>}
            </div>
            <figure className="film"><Img image={c.image} sizes="(min-width: 1320px) 1224px, 92vw" ratio="16/9" eager marks={fieldMarks('image', 'Image', { type: 'media' })} /></figure>
          </div>
        </section>
        {journey.length > 0 && (
          <section className="journey" aria-labelledby="journey-h">
            <div className="wrap">
              <div className="sec-head"><h2 className="headline" id="journey-h">The journey</h2></div>
              <div className="cards">{journey.map((x) => <ExperienceCard key={x} path={x} />)}</div>
              <p className="chat-line">Our teams can take it from here. <a href={CHAT_URL}>Chat with the team</a></p>
            </div>
          </section>
        )}
        {c.featuredOffers.filter((x) => graph[x]).map((x) => <OfferFeature key={x} path={x} color={wellness?.color} />)}
        {c.properties.length > 0 && (
          <section className="dest" aria-labelledby="dest-h">
            <div className="wrap">
              <div className="sec-head"><h2 className="headline" id="dest-h">Destinations</h2></div>
              <div className="cards">{c.properties.map((x) => <PropertyCard key={x} path={x} />)}</div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
