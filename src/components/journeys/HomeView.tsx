'use client';

/**
 * The front door asks what you want to feel. Five passion panels route you, then the campaign as
 * a journey across properties, its offer, and the destinations.
 */
import { passionById } from '@/lib/journeys/passions';
import { fieldMarks, passionHref, recordMarks, toExperienceB, toPropertyB, toRestaurant } from '@/lib/journeys/model';
import { toCampaign } from '@/lib/records';
import { ExperienceCard, PropertyCard } from './Cards';
import { CHAT_URL, Footer, Header, Img, passionStyle } from './Chrome';
import { useRecords, useWhere } from './LiveRecords';
import OfferFeature from './OfferFeature';

export interface Panel { passion: string; feature: string; count: string }

interface Props { campaign: string; panels: Panel[]; journey: string[]; offer: string; properties: string[] }

const PANEL_SIZES = '(min-width: 1024px) 640px, 92vw';

export default function HomeView({ campaign, panels, journey, offer, properties }: Props) {
  const graph = useRecords();
  const { tier, base } = useWhere();
  const camp = toCampaign(graph[campaign]?.data, base);
  const featureImage = (path: string) => {
    const rec = graph[path];
    if (!rec) return null;
    const d = rec.data;
    if (rec.schemaName === 'campaign') return toCampaign(d, base).image;
    if (rec.schemaName === 'restaurant') return toRestaurant(d, base).image;
    if (rec.schemaName === 'property') return toPropertyB(d, base).image;
    return toExperienceB(d, base).image;
  };
  const wellness = passionById('wellness');
  return (
    <>
      <Header tier={tier} />
      <main id="main">
        <section className="cover-sec">
          <div className="wrap">
            <h1 className="cover">What do you want to feel?</h1>
            <p className="deck">Whether staying for business or leisure, discover our most inspiring properties all around the world.</p>
          </div>
        </section>
        <section aria-label="Passions">
          <div className="wrap panels">
            {panels.map(({ passion, feature, count }, i) => {
              const p = passionById(passion);
              const image = featureImage(feature);
              if (!p) return null;
              return (
                <article key={p.id} className="panel" style={passionStyle(p.color)}>
                  {image && <Img image={image} sizes={PANEL_SIZES} ratio="16/9" eager={i === 0} marks={{ ...recordMarks(feature), ...fieldMarks('image', 'Image', { type: 'media' }) }} />}
                  <div className="panel-body">
                    <h2 className="panel-title"><a href={passionHref(p.id, tier)}>{p.name}</a></h2>
                    {count && <p className="panel-meta">{count}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        {graph[campaign] && (
          <section className="journey" aria-labelledby="journey-h" style={passionStyle(wellness?.color)} {...recordMarks(graph[campaign].path)}>
            <div className="wrap">
              <div className="sec-head">
                <h2 className="display" id="journey-h" {...fieldMarks('name', 'Name')}>{camp.name}</h2>
                <p className="deck" {...fieldMarks('messaging', 'Messaging')}>{camp.messaging}</p>
              </div>
              <div className="cards">{journey.map((path) => <ExperienceCard key={path} path={path} />)}</div>
              <p className="chat-line">Our teams can take it from here. <a href={CHAT_URL}>Chat with the team</a></p>
            </div>
          </section>
        )}
        {offer && graph[offer] && <OfferFeature path={offer} color={wellness?.color} headingLevel={2} />}
        <section className="dest" aria-labelledby="dest-h">
          <div className="wrap">
            <div className="sec-head"><h2 className="headline" id="dest-h">Destinations</h2></div>
            <div className="cards">{properties.map((path) => <PropertyCard key={path} path={path} />)}</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
