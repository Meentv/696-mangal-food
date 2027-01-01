import { ArrowDown, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { SITE } from '../data/site';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-img"
        src="/images/hero-exterior.jpg"
        alt="The 696 Mangal restaurant frontage on Fulham Road, with gold signage above the windows"
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <div className="container">
          <p className="hero-kicker hero-anim">696 Fulham Road · London SW6</p>
          <h1 className="hero-anim d1">A taste of <em>Turkish grill</em></h1>
          <p className="hero-sub hero-anim d2">
            Charcoal-grilled kebabs, doner carved fresh, and Turkish starters served
            in the heart of Fulham. Eat in, take away, or order to your door.
          </p>
          <div className="hero-actions hero-anim d3">
            <a className="btn btn-gold" href="#menu">
              <UtensilsCrossed size={16} /> Explore the Menu
            </a>
            <a
              className="btn btn-outline-light"
              href={SITE.ubereats}
              target="_blank" rel="noopener noreferrer"
            >
              Order Online
            </a>
          </div>
          <div className="hero-meta hero-anim d4">
            <span><MapPin size={15} /> Fulham, London</span>
            <span><Phone size={15} /> {SITE.phoneDisplay}</span>
            <span><ArrowDown size={15} /> Scroll to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}
