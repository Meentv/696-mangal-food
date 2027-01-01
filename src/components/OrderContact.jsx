import { ArrowUpRight, MapPin, Phone, Navigation } from 'lucide-react';
import { SITE } from '../data/site';

export function OrderBand() {
  return (
    <section className="order-band" id="order">
      <div className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0' }}>
        <div className="order-grid">
          <div className="reveal">
            <h2>Order 696 Mangal <em style={{ color: '#ffe9c4' }}>to your door</em></h2>
            <p>
              The full menu, from mixed grills to baklava, is available for delivery
              and collection through our ordering platforms. Pick your favourite and
              we will take care of the rest.
            </p>
          </div>
          <div className="order-actions reveal" data-delay="1">
            <a className="btn btn-cream" href={SITE.ubereats} target="_blank" rel="noopener noreferrer">
              Order on Uber Eats <ArrowUpRight size={15} />
            </a>
            <a className="btn btn-outline-cream" href={SITE.justeat} target="_blank" rel="noopener noreferrer">
              Order on Just Eat <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <p className="eyebrow">Visit Us</p>
            <h2 style={{ margin: '1rem 0 0.6rem' }}>Find us on <em>Fulham Road</em></h2>
            <p className="lede">
              We are on the Fulham Road in Parsons Green, Fulham. Pop in for a
              sit-down grill, or call ahead for takeaway.
            </p>

            <div className="contact-facts">
              <div className="contact-fact">
                <MapPin />
                <div>
                  <small>Address</small>
                  <p>696 Mangal<br />696 Fulham Road<br />London SW6 5SA</p>
                </div>
              </div>
              <div className="contact-fact">
                <Phone />
                <div>
                  <small>Telephone</small>
                  <a className="val" href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                </div>
              </div>
              <div className="contact-fact">
                <Navigation />
                <div>
                  <small>Getting here</small>
                  <a className="val" href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer">
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a className="btn btn-dark" href={SITE.ubereats} target="_blank" rel="noopener noreferrer">
                Order on Uber Eats <ArrowUpRight size={15} />
              </a>
              <a className="btn btn-line" href={SITE.justeat} target="_blank" rel="noopener noreferrer">
                Order on Just Eat <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="map-frame reveal" data-delay="1">
            <iframe
              title="Map showing the location of 696 Mangal, 696 Fulham Road, London SW6 5SA"
              src={SITE.mapEmbed}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
