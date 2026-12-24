'use client';

/**
 * The guest app's stay screen, phone-sized: the stay (an offer of the property), the days by
 * passion, and Chat with the team. A web version of a native screen, labelled as such: the app
 * itself is native (Swift, Kotlin) and reads the same records.
 */
import { byPassion, passionOf } from '@/lib/journeys/passions';
import {
  fieldMarks, formatMinutes, hrefOf, recordMarks, toExperienceB, toOfferB, toPropertyB, toRestaurant,
} from '@/lib/journeys/model';
import { CHAT_URL, Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

export default function AppView({ property, focus }: { property: string; focus: string }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const propRec = graph[property];
  const p = toPropertyB(propRec?.data, base);
  const offerPath = p.offers.find((x) => graph[x]) ?? '';
  const offer = toOfferB(graph[offerPath]?.data, base);
  const items = [...p.experiences, ...p.restaurants].filter((x) => graph[x]);
  const groups = byPassion(items, (x) => passionOf(graph[x].schemaName, toExperienceB(graph[x].data).category));
  const team = p.city.split(',').pop()?.trim() || p.name;
  return (
    <>
      <header className="app-bar">
        <div className="app">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/journeys/logo-night.svg" width={220} height={102} alt="Four Seasons Hotels and Resorts" />
          <span className="app-label">Four Seasons app · web version</span>
        </div>
      </header>
      <main id="main" className="app">
        <section id="stay" aria-labelledby="stay-h" {...(propRec ? recordMarks(propRec.path) : {})}>
          <h1 id="stay-h" {...fieldMarks('name', 'Name')}>{p.name || 'This property is not published yet.'}</h1>
          <p className="sample">Sample stay · <span {...fieldMarks('city', 'City')}>{p.city}</span></p>
          {offerPath && (
            <div className="stay" {...recordMarks(graph[offerPath].path)}>
              <Img image={offer.image} sizes="(min-width: 480px) 448px, 92vw" ratio="16/9" eager marks={fieldMarks('image', 'Image', { type: 'media' })} />
              <div className="stay-body">
                <h2 className="stay-title" {...fieldMarks('headline', 'Headline')}>{offer.headline}</h2>
                {offer.validity && <p className="stay-meta" {...fieldMarks('validity', 'Validity')}>{offer.validity}</p>}
              </div>
            </div>
          )}
        </section>
        {groups.length > 0 && (
          <section id="days" aria-labelledby="days-h">
            <h2 id="days-h">Your days</h2>
            <ul className="chips" aria-label="Passions">
              {groups.map(([g]) => <li key={g.id}><a className="chip" href={`#day-${g.id}`} style={passionStyle(g.color)}>{g.name}</a></li>)}
            </ul>
            {groups.map(([g, list]) => (
              <div key={g.id} className="day" id={`day-${g.id}`} style={passionStyle(g.color)}>
                <span className="tag">{g.name}</span>
                <ul className="rows">
                  {list.map((x) => {
                    const rec = graph[x];
                    const isRestaurant = rec.schemaName === 'restaurant';
                    const e = toExperienceB(rec.data, base);
                    const r = toRestaurant(rec.data, base);
                    const meta = isRestaurant
                      ? r.hours.map((h) => [h.label, h.value].filter(Boolean).join(' ')).join(' · ')
                      : [e.schedule, formatMinutes(e.durationMinutes)].filter(Boolean).join(' · ');
                    return (
                      <li key={x} className={`row${x === focus ? ' row-focus' : ''}`} {...recordMarks(rec.path)}>
                        <h3 className="row-title"><a href={hrefOf(x, tier)} {...fieldMarks(isRestaurant ? 'name' : 'title', isRestaurant ? 'Name' : 'Title')}>{isRestaurant ? r.name : e.title}</a></h3>
                        {meta && (
                          <span className="row-meta">
                            {isRestaurant ? meta : <>
                              {e.schedule && <span {...fieldMarks('schedule', 'Schedule')}>{e.schedule}</span>}
                              {e.schedule && e.durationMinutes ? ' · ' : ''}
                              {e.durationMinutes ? <span className="num" {...fieldMarks('durationMinutes', 'Duration (minutes)', { type: 'number', edit: false })}>{formatMinutes(e.durationMinutes)}</span> : null}
                            </>}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        )}
        <section id="chat" aria-labelledby="chat-h">
          <h2 id="chat-h">Chat with the {team} team</h2>
          <p className="chat-line">We’ll be there to help in every moment.</p>
          <form className="composer" action={CHAT_URL} method="get" aria-labelledby="chat-h">
            <label className="sr" htmlFor="msg">Message the {team} team</label>
            <input id="msg" name="q" type="text" placeholder={`Message the ${team} team`} autoComplete="off" enterKeyHint="send" />
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        </section>
      </main>
      <nav className="tabs" aria-label="App">
        <ul><li><a href="#stay">Stay</a></li><li><a href="#days">Days</a></li><li><a href="#chat">Chat</a></li></ul>
      </nav>
    </>
  );
}
