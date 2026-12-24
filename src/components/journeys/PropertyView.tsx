'use client';

/**
 * A property, made from its records: the cover, then its experiences and restaurants grouped by
 * passion (a colour rule above each group), its offers, and the facts (address, phone, amenities).
 */
import { byPassion, passionOf } from '@/lib/journeys/passions';
import { fieldMarks, passionHref, recordMarks, toExperienceB, toPropertyB } from '@/lib/journeys/model';
import { OfferCard, PassionCard } from './Cards';
import { BOOK_URL, Breadcrumb, CHAT_URL, Footer, Header, Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

export default function PropertyView({ path }: { path: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const rec = graph[path];
  const p = toPropertyB(rec?.data, base);
  const items = [...p.experiences, ...p.restaurants].filter((x) => graph[x]);
  const groups = byPassion(items, (x) => passionOf(graph[x].schemaName, toExperienceB(graph[x].data).category));
  const offers = p.offers.filter((x) => graph[x]);
  return (
    <>
      <Header tier={tier} />
      <main id="main" {...(rec ? recordMarks(rec.path) : {})}>
        <section className="prop-cover">
          <div className="wrap">
            <Breadcrumb items={[['Four Seasons', passionHref(null, tier)], [p.city || p.name, null]]} />
            <div className="prop-head">
              <h1 className="display" {...fieldMarks('name', 'Name')}>{p.name || 'This property is not published yet.'}</h1>
              <p className="prop-place"><span {...fieldMarks('city', 'City')}>{p.city}</span>{p.country && ' · '}<span {...fieldMarks('country', 'Country')}>{p.country}</span></p>
              {p.summary && <p className="deck" {...fieldMarks('summary', 'Summary')}>{p.summary}</p>}
              <a className="btn btn-primary" href={BOOK_URL}>Check rates</a>
            </div>
            <figure className="film"><Img image={p.image} sizes="(min-width: 1320px) 1224px, 92vw" ratio="16/9" eager marks={fieldMarks('image', 'Image', { type: 'media' })} /></figure>
          </div>
        </section>
        {groups.length > 0 && (
          <section className="exps" aria-labelledby="exps-h">
            <div className="wrap">
              <h2 className="display" id="exps-h">Experiences</h2>
              <ul className="chips" aria-label="Passions">
                {groups.map(([g]) => <li key={g.id}><a className="chip" href={`#${g.id}`} style={passionStyle(g.color)}>{g.name}</a></li>)}
              </ul>
              {groups.map(([g, list]) => (
                <div key={g.id} className="group" id={g.id} style={passionStyle(g.color)}>
                  <h3 className="group-title">{g.name}</h3>
                  <div className="cards">{list.map((x) => <PassionCard key={x} path={x} />)}</div>
                </div>
              ))}
              <p className="chat-line">Our team can take it from here. <a href={CHAT_URL}>Chat with the team</a></p>
            </div>
          </section>
        )}
        {offers.length > 0 && (
          <section className="dest" aria-labelledby="offers-h">
            <div className="wrap">
              <div className="sec-head"><h2 className="headline" id="offers-h">Offers</h2></div>
              <div className="cards">{offers.map((x) => <OfferCard key={x} path={x} />)}</div>
            </div>
          </section>
        )}
        {(p.address || p.phone || p.amenities.length > 0) && (
          <section className="rooms" aria-labelledby="visit-h">
            <div className="wrap rooms-grid">
              <div>
                <h2 className="headline" id="visit-h">Visit</h2>
                {p.address && <p {...fieldMarks('address', 'Address')}>{p.address}</p>}
                {p.phone && <p><a href={`tel:${p.phone.replace(/[^+\d]/g, '')}`} {...fieldMarks('phone', 'Phone')}>{p.phone}</a></p>}
                {p.bookingUrl && <a className="text-action" href={p.bookingUrl}>fourseasons.com</a>}
              </div>
              {p.amenities.length > 0 && (
                <div>
                  <h2 className="headline">Amenities</h2>
                  <ul className="amenities">{p.amenities.map((a, i) => <li key={a} {...fieldMarks(`amenities/${i}`, 'Amenity')}>{a}</li>)}</ul>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
