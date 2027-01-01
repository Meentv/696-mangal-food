import { ArrowUpRight, Phone, MapPin } from 'lucide-react';
import { SITE, NAV_LINKS } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand-name">696 <span>MANGAL</span></p>
            <p>
              Turkish grill and kebab restaurant on Fulham Road, London.
              Charcoal grills, doner kebabs and Turkish starters, eat in or take away.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
              <li><a href="#signature">Signature Dishes</a></li>
            </ul>
          </div>

          <div>
            <h4>Order Online</h4>
            <ul>
              <li><a href={SITE.ubereats} target="_blank" rel="noopener noreferrer">Uber Eats <ArrowUpRight size={13} style={{ verticalAlign: '-1px' }} /></a></li>
              <li><a href={SITE.justeat} target="_blank" rel="noopener noreferrer">Just Eat <ArrowUpRight size={13} style={{ verticalAlign: '-1px' }} /></a></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><MapPin size={14} style={{ verticalAlign: '-2px', marginRight: '0.35rem', color: 'var(--gold)' }} />696 Fulham Road, London SW6 5SA</li>
              <li><Phone size={14} style={{ verticalAlign: '-2px', marginRight: '0.35rem', color: 'var(--gold)' }} /><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} 696 Mangal. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
            <video
              autoPlay muted loop playsInline preload="metadata"
              poster="/images/mixed-platter.jpg"
              aria-hidden="true" tabIndex={-1}
              style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%', border: '1px solid var(--gold)' }}
            >
              <source src="/video/ornament.mp4" type="video/mp4" />
            </video>
            Turkish Grill · Fulham, London
          </span>
        </div>
      </div>
    </footer>
  );
}
