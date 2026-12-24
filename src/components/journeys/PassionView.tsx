'use client';

/**
 * One passion across every property: a band in its colour, then its experiences (and for
 * Culinary its restaurants) grouped by destination. Chips jump to a destination.
 */
import { passionById } from '@/lib/journeys/passions';
import { fieldMarks, hrefOf, passionHref, recordMarks, toPropertyB } from '@/lib/journeys/model';
import { placeLabels } from '@/lib/journeys/pick';
import { PassionCard } from './Cards';
import { Breadcrumb, CHAT_URL, Footer, Header, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';

export interface Group { property: string; items: string[] }

const anchor = (path: string) => path.split('/').pop() ?? '';

export default function PassionView({ passion, count, groups }: { passion: string; count: string; groups: Group[] }) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const p = passionById(passion);
  if (!p) return null;
  const labels = placeLabels(groups.map((g) => {
    const prop = toPropertyB(graph[g.property]?.data, base);
    return { city: prop.city, name: prop.name, fallback: anchor(g.property) };
  }));
  return (
    <>
      <Header tier={tier} active={p.id} />
      <main id="main">
        <section className="band" style={passionStyle(p.color)}>
          <div className="wrap">
            <Breadcrumb items={[['Four Seasons', passionHref(null, tier)], [p.name, null]]} />
            <div className="band-body">
              <h1 className="cover">{p.name}</h1>
              {count && <p className="deck">{count}</p>}
            </div>
          </div>
        </section>
        <section className="exps" aria-label={`${p.name} by destination`} style={passionStyle(p.color)}>
          <div className="wrap">
            <ul className="chips" aria-label="Destinations">
              {groups.map((g, i) => (
                <li key={g.property}><a className="chip" href={`#${anchor(g.property)}`}>{labels[i]}</a></li>
              ))}
            </ul>
            {groups.map((g) => {
              const rec = graph[g.property];
              const prop = toPropertyB(rec?.data, base);
              return (
                <div key={g.property} className="group" id={anchor(g.property)}>
                  <h2 className="group-title" {...(rec ? recordMarks(rec.path) : {})}>
                    <a href={hrefOf(g.property, tier)} {...fieldMarks('name', 'Name')}>{prop.name || anchor(g.property)}</a>
                  </h2>
                  <div className="cards">{g.items.map((path) => <PassionCard key={path} path={path} />)}</div>
                </div>
              );
            })}
            <p className="chat-line">Not sure where to start? <a href={CHAT_URL}>Chat with the team</a></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
