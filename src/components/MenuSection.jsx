import { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { MENU, CATEGORIES, formatPrice } from '../data/menu';
import { SITE } from '../data/site';

function MenuItem({ item }) {
  return (
    <article className="menu-item">
      {item.image && (
        <div className="menu-item-media">
          <img src={item.image} alt={item.imageAlt || item.name} loading="lazy" />
        </div>
      )}
      <div className="menu-item-body">
        <div className="menu-item-top">
          <h4 className="menu-item-name">{item.name}</h4>
          <span className="menu-dots" aria-hidden="true" />
          <span className="menu-item-price">{formatPrice(item.price)}</span>
        </div>
        {item.description && <p className="menu-item-desc">{item.description}</p>}
      </div>
    </article>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const items = useMemo(() => MENU[active] || [], [active]);
  const activeCat = CATEGORIES.find((c) => c.id === active);

  return (
    <section className="section" id="menu" style={{ background: 'var(--paper)' }}>
      <div className="container">
        <div className="menu-layout">
          <aside className="menu-side reveal">
            <video
              className="ornament"
              autoPlay muted loop playsInline preload="metadata"
              poster="/images/mixed-platter.jpg"
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src="/video/ornament.mp4" type="video/mp4" />
            </video>
            <p className="eyebrow">The Menu</p>
            <h2>Everything, <em>cooked to order</em></h2>
            <p>
              Starters, soups, doner kebabs, charcoal grills, wraps and something
              sweet to finish. Prices checked against the live Uber Eats listing.
            </p>
            <div className="menu-note">
              <b><Info size={13} style={{ verticalAlign: '-2px', marginRight: '0.3rem' }} /> Good to know</b>
              Prices are taken from the Uber Eats listing where the dish is shown there.
              Fish, chocolate baklava and a few canned drinks appear on the Just Eat listing.
              Delivery prices can differ, so do check the platform when you order.
            </div>
          </aside>

          <div>
            <div className="menu-cats reveal" role="tablist" aria-label="Menu categories">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active === c.id}
                  className={`cat-btn${active === c.id ? ' is-active' : ''}`}
                  onClick={() => setActive(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="menu-panel" key={active} role="tabpanel">
              <div className="menu-panel-head">
                <h3>{activeCat.label}</h3>
                <span>{items.length} dishes</span>
              </div>
              {items.map((item) => (
                <MenuItem key={item.name} item={item} />
              ))}
            </div>

            <div className="menu-foot reveal">
              <p>
                <b>Hungry already?</b>
                Order the full menu for delivery or collection on Uber Eats and Just Eat.
              </p>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <a className="btn btn-gold" href={SITE.ubereats} target="_blank" rel="noopener noreferrer">
                  Uber Eats <ArrowUpRight size={15} />
                </a>
                <a className="btn btn-outline-light" href={SITE.justeat} target="_blank" rel="noopener noreferrer">
                  Just Eat <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
