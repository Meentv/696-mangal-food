import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { SITE, NAV_LINKS } from '../data/site';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`nav${solid ? ' is-solid' : ''}`}>
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="696 Mangal, home">
            <span className="brand-name">696 <span>MANGAL</span></span>
            <span className="brand-sub">Turkish Grill · Fulham</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <a
            className="btn btn-gold nav-cta nav-cta-desktop"
            href={SITE.ubereats}
            target="_blank" rel="noopener noreferrer"
          >
            Order Online <ArrowUpRight size={15} />
          </a>

          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {l.label} <ArrowUpRight />
            </a>
          ))}
        </nav>
        <div className="drawer-order">
          <a className="btn btn-gold" href={SITE.ubereats} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} style={{ borderBottom: 'none', fontFamily: 'var(--sans)', fontSize: '0.82rem' }}>
            Order on Uber Eats
          </a>
          <a className="btn btn-outline-light" href={SITE.phoneHref} style={{ borderBottom: 'none', fontFamily: 'var(--sans)', fontSize: '0.82rem' }}>
            <Phone size={15} /> Call Us
          </a>
        </div>
      </div>
    </>
  );
}
