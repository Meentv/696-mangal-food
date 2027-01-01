import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

const FACTS = [
  ['Find us', '696 Fulham Road, SW6 5SA'],
  ['Eating in', 'Tables inside, plus seats out front'],
  ['Takeaway', 'Wrap up and go, or order ahead'],
  ['Delivery', 'Via Uber Eats and Just Eat'],
];

export default function Atmosphere() {
  return (
    <section className="section section-dark" style={{ paddingTop: 0 }} id="atmosphere">
      <div className="container">
        <div className="atmo-grid">
          <div className="atmo-video reveal">
            <video
              autoPlay muted loop playsInline preload="metadata"
              poster="/images/exterior-video-poster.jpg"
              aria-label="Film of the 696 Mangal storefront on Fulham Road"
            >
              <source src="/video/exterior.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <span className="atmo-video-tag"><MapPin size={13} style={{ verticalAlign: '-2px' }} /> Fulham Road, SW6</span>
          </div>

          <div className="atmo-copy reveal" data-delay="1">
            <p className="eyebrow on-dark">The Restaurant</p>
            <h2 style={{ marginTop: '1rem' }}>On Fulham Road, <em>in Parsons Green</em></h2>
            <p>
              You will spot the gold 696 Mangal lettering from down the street.
              Step inside for the counter, the grill and the display of skewers
              ready to go over the coals, or grab a table outside and watch
              Fulham Road go by.
            </p>
            <ul className="atmo-facts">
              {FACTS.map(([k, v]) => (
                <li key={k}><span>{k}</span><b>{v}</b></li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '0.9rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <a className="btn btn-gold" href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer">
                Get Directions <ArrowUpRight size={15} />
              </a>
              <a className="btn btn-outline-light" href={SITE.phoneHref}>
                <Phone size={15} /> {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
