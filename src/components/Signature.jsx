import { Play, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';
import { formatPrice } from '../data/menu';

const CLASSICS = [
  { name: 'Mix Grill 1', note: 'Chicken shish, lamb shish and lamb kofte', price: 22.9 },
  { name: 'Mix Grill 3', note: 'Shish, kofte and wings, the fuller spread', price: 38.9 },
  { name: 'Lamb Chops', note: 'Seasoned and grilled on skewers', price: 22.9 },
  { name: 'Chicken Shish', note: 'Marinated chicken pieces, charcoal grilled', price: 17.9 },
  { name: 'Chicken Wings', note: 'Fourteen pieces, charcoal grilled', price: 17.9 },
  { name: 'Lamb Doner', note: 'The house special, carved from the spit', price: 15.9 },
];

export default function Signature() {
  return (
    <section className="section section-dark" id="signature">
      <div className="container">
        <div className="section-head split reveal">
          <div>
            <p className="eyebrow on-dark">Signature Dishes</p>
            <h2 style={{ marginTop: '1rem' }}>From the <em>charcoal grill</em></h2>
          </div>
          <p className="lede" style={{ maxWidth: '40ch' }}>
            The mixed grill is where 696 Mangal makes its name. Generous, hot
            from the coals, and served with all the trimmings.
          </p>
        </div>

        <div className="signature-grid">
          <figure className="sig-main reveal">
            <img
              src="/images/grill-tray.jpg"
              alt="A mixed grill tray loaded with grilled shish, kofte and wings, served with rice and salad"
              loading="lazy"
            />
            <figcaption className="sig-badge">Mix Grill · £22.90</figcaption>
          </figure>

          <div className="sig-side">
            <div className="sig-video reveal" data-delay="1">
              <video
                autoPlay muted loop playsInline preload="metadata"
                poster="/images/mixed-video-poster.jpg"
                aria-label="Close-up film of a mixed grill platter with skewers, flatbread and cacik"
              >
                <source src="/video/mixed-grill.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <span className="sig-video-tag"><Play size={13} /> The Mixed Grill</span>
            </div>

            <div className="sig-copy reveal" data-delay="2">
              <h3>Mix Grill 2</h3>
              <p>
                Chicken shish, lamb shish and chicken kofte with salad, bread,
                bulgur or rice, garlic and chilli sauce. The plate that built
                the reputation, priced at £22.90.
              </p>
              <div className="price-row">
                <span className="price">{formatPrice(22.9)}</span>
                <a className="btn btn-gold" href={SITE.ubereats} target="_blank" rel="noopener noreferrer">
                  Order Now <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="sig-list reveal">
          {CLASSICS.map((d, i) => (
            <a
              key={d.name}
              className="sig-list-row"
              href={SITE.ubereats}
              target="_blank" rel="noopener noreferrer"
              aria-label={`${d.name}, ${formatPrice(d.price)}, order on Uber Eats`}
            >
              <span className="num">0{i + 1}</span>
              <span className="dish">{d.name}<small>{d.note}</small></span>
              <span className="price" style={{ fontSize: '1.2rem' }}>{formatPrice(d.price)}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
