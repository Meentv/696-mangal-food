import { useEffect, useState } from 'react';
import { ArrowDown, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { SITE } from '../data/site';

const POSTER = '/images/exterior-video-poster.jpg';

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const showVideo = !reducedMotion && !videoFailed;

  return (
    <section className="hero" id="home">
      {showVideo ? (
        <video
          className="hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={POSTER}
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        >
          <source
            src="/video/exterior.mp4"
            type="video/mp4"
            onError={() => setVideoFailed(true)}
          />
        </video>
      ) : (
        <img
          className="hero-media"
          src={POSTER}
          alt="The 696 Mangal storefront and signage on Fulham Road, London"
          fetchPriority="high"
        />
      )}
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <div className="container">
          <p className="hero-kicker hero-anim">696 Fulham Road · London SW6</p>
          <h1 className="hero-anim d1">A taste of <em>Turkish grill</em></h1>
          <p className="hero-sub hero-anim d2">
            Charcoal-grilled kebabs, doner carved fresh, and Turkish starters served
            in the heart of Fulham. Eat in, take away, or order online.
          </p>
          <div className="hero-actions hero-anim d3">
            <a className="btn btn-gold" href="#menu">
              <UtensilsCrossed size={16} /> Explore the Menu
            </a>
            <a
              className="btn btn-outline-light"
              href={SITE.orderUrl}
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
