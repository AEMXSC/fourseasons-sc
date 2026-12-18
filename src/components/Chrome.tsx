/**
 * fourseasons.com's property navigation and footer, on the site's own markup and class names so
 * its stylesheet (public/fs) styles them as is. Static: the page's words come from lib/labels.ts,
 * the property's name from its record when the page has one.
 */
import { FOOTER_HTML } from '@/lib/footer-html';
import type { Labels } from '@/lib/labels';

interface NavProps {
  t: Labels;
  propertyName?: string; // the property record's name; the offer pages' default otherwise
  active: string; // the nav label to underline
  ctaUrl?: string;
}

export function PropertyNav({ t, propertyName, active, ctaUrl }: NavProps) {
  return (
    <>
      <nav aria-label="Top Navigation" className="Navigation Navigation--isPropertyNav">
        <div className="Navigation-lg nav-lg is-StickExpanded">
          <div className="Navigation-background">
            <div className="Navigation-background-blur">
              <div className="Navigation-topBar">
                <a className="CTA CTA--text--light Navigation-link" href="https://www.fourseasons.com/find_a_hotel_or_resort/">All Hotels and Resorts</a>
                <span className="CTA CTA--text--light Navigation-link">{t.language}</span>
              </div>
              <div className="Navigation-bar">
                <a href="https://www.fourseasons.com/" className="Navigation-logoContainer">
                  <div className="Navigation-logo"><span className="visuallyhidden">Four Seasons</span></div>
                </a>
                <div className="Navigation-linksContainer">
                  <span className="CTA CTA--text--light Navigation-pageName ty-h2">{propertyName || t.property}</span>
                  <div className="Navigation-links">
                    <div className="Navigation-mainLinksContainer" role="navigation" aria-label="Main Links Navigation">
                      <ul className="Navigation-mainLinks">
                        {t.nav.map((label) => (
                          <li key={label} className="NavigationItem NavigationItem--collapsed NavigationItem--mainLink">
                            <div className={`NavigationItem-link${label === active ? ' NavigationItem-link--activeCategory' : ''}`}>
                              <span className="CTA CTA--text--light">{label}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="Navigation-ctaGroup">
                  <a className="CTA CTA--secondary--light Navigation-cta" href={ctaUrl || undefined}>{t.checkRates}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="Navigation-bodySpacer Navigation-bodySpacer--expanded" />
    </>
  );
}

export function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />;
}

/** The site's dark title band, with the record's image under it when there is one. */
export function TitleHero({ breadcrumb, title, titleField, image, imageField }: {
  breadcrumb: string;
  title: React.ReactNode;
  titleField?: Record<string, string>;
  image: { src: string; alt: string };
  imageField?: Record<string, string>;
}) {
  return (
    <div className="StandardHero StandardHero--dark" role="banner">
      <div className="StandardHero-title container">
        <span className="StandardHero-breadcrumb CTA CTA--underlined--dark ty-h4">{breadcrumb}</span>
        <div className="Heading StandardHero-heading">
          <h1 className="Heading-title ty-h1" {...titleField}>{title}</h1>
        </div>
      </div>
      {image.src ? (
        <div className="Hero StandardHero-hero">
          <div className="BackgroundImage Hero-backgroundImage">
            <picture className="BackgroundImage-picture">
              <img className="BackgroundImage-img" src={image.src} alt={image.alt} {...imageField} />
            </picture>
          </div>
        </div>
      ) : (
        // no image yet: it comes from Bynder in the demo
        <div className="fs-heroPlaceholder" aria-hidden="true" {...imageField} />
      )}
    </div>
  );
}

/** The site's centred introduction paragraph. */
export function Intro({ children, fieldProps }: { children: React.ReactNode; fieldProps?: Record<string, string> }) {
  return (
    <div className="Introduction container">
      <div className="row">
        <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2 offset-xl-3 col-xl-6">
          <div className="normal Introduction-text ty-b2" {...fieldProps}>{children}</div>
        </div>
      </div>
    </div>
  );
}
