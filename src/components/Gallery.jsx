import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';

export const GALLERY = [
  { src: '/images/mixed-platter.jpg', caption: 'Mixed grill platter', span: 'big', alt: 'A large platter of charcoal grilled meats with charred peppers and flatbread' },
  { src: '/images/hero-exterior.jpg', caption: '696 Mangal, Fulham Road', span: 'wide', alt: 'Outside 696 Mangal on Fulham Road' },
  { src: '/images/feast.jpg', caption: 'The full table', span: '', alt: 'A table spread with mixed grill, soups, starters, flatbread and ayran bottles' },
  { src: '/images/grill-plate.jpg', caption: 'Fresh off the grill', span: 'tall', alt: 'A plate of grilled skewers, wings and peppers resting by the grill' },
  { src: '/images/interior.jpg', caption: 'Inside the restaurant', span: 'tall', alt: 'The restaurant interior with counter, display fridges and hanging lights' },
  { src: '/images/grill-tray.jpg', caption: 'Mix grill with rice', span: 'wide', alt: 'Mixed grill tray with rice and salad on a restaurant table' },
  { src: '/images/cold-starters.jpg', caption: 'Cold starters', span: '', alt: 'Hummus, tarama, cacik and salad bowls served with bread' },
  { src: '/images/exterior-video-poster.jpg', caption: 'Finding us on Fulham Road', span: 'wide', alt: 'The 696 Mangal storefront seen from across Fulham Road' },
];

export default function Gallery() {
  const [index, setIndex] = useState(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((dir) => {
    setIndex((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, step]);

  return (
    <section className="section section-dark" id="gallery">
      <div className="container">
        <div className="section-head split reveal">
          <div>
            <p className="eyebrow on-dark">Gallery</p>
            <h2 style={{ marginTop: '1rem' }}>Food, fire <em>and Fulham Road</em></h2>
          </div>
          <p className="lede" style={{ maxWidth: '40ch' }}>
            Real dishes from the grill and real corners of the restaurant.
            Tap any photograph to look closer.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <button
              key={g.src + i}
              className={`g-item ${g.span || ''} reveal`}
              onClick={() => setIndex(i)}
              aria-label={`View larger photo: ${g.caption}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span className="g-cap">{g.caption} <Expand size={16} /></span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[index].caption} onClick={close}>
          <button className="lb-btn lb-close" onClick={close} aria-label="Close"><X /></button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><ChevronLeft /></button>
          <img src={GALLERY[index].src} alt={GALLERY[index].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><ChevronRight /></button>
          <p className="lightbox-cap">{GALLERY[index].caption}</p>
          <p className="lightbox-count">{index + 1} / {GALLERY.length}</p>
        </div>
      )}
    </section>
  );
}
