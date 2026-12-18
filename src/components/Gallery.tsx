/**
 * A scrolling strip of record images: the property's own and each linked record's. Every image
 * sits in its record's own content path, so a new image picked in SC Studio (or from Bynder)
 * shows here as soon as the author changes it.
 */
import type { Labels } from '@/lib/labels';
import { field } from './useStudioGraph';

export interface GalleryItem {
  path: string;
  src: string;
  alt: string;
  caption: string;
}

export default function Gallery({ items, t }: { items: GalleryItem[]; t: Labels }) {
  const shown = items.filter((i) => i.src);
  if (shown.length < 2) return null;
  return (
    <section className="fs-gallery" aria-labelledby="gallery-h">
      <h2 id="gallery-h" className="fs-section-title ty-c1">{t.gallery}</h2>
      {/* a focusable region, so the strip scrolls from the keyboard too */}
      <div className="fs-gallery-strip" role="region" aria-labelledby="gallery-h" tabIndex={0}>
        {shown.map((i) => (
          <figure key={i.path} className="fs-gallery-item" data-content-path={i.path}>
            {/* eslint-disable-next-line @next/next/no-img-element -- record images come from AEM or Bynder hosts as is */}
            <img src={i.src} alt={i.alt} loading="lazy" {...field('image', 'Image', 'media')} />
            {i.caption && <figcaption className="ty-b3">{i.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
