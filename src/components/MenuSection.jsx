import { useMemo, useState } from 'react';
import { ArrowUpRight, Info, Phone } from 'lucide-react';
import { MENU, CATEGORIES, formatPrice } from '../data/menu';
import { SITE } from '../data/site';

function DishCard({ item }) {
  return (
    <article className="dish-card">
      <div className="dish-media">
        <img
          src={item.image}
          alt={item.imageAlt || item.name}
          loading="lazy"
          width="800"
          height="600"
        />
        {item.illustrative && <span className="dish-tag">Illustrative image</span>}
      </div>
      <div className="dish-body">
        <div className="dish-top">
          <h4 className="dish-name">{item.name}</h4>
          <span className="dish-price">{formatPrice(item.price)}</span>
        </div>
        {item.description && <p className="dish-desc">{item.description}</p>}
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
              sweet to finish.
            </p>
            <div className="menu-note">
              <b><Info size={13} style={{ verticalAlign: '-2px', marginRight: '0.3rem' }} /> Good to know</b>
              All prices are shown in pounds sterling. Dishes marked
              &ldquo;illustrative image&rdquo; use representative photography;
              unmarked photographs are of dishes served at 696 Mangal.
              Please confirm current prices when ordering.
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
              <div className="menu-grid">
                {items.map((item) => (
                  <DishCard key={item.name} item={item} />
                ))}
              </div>
            </div>

            <div className="menu-foot reveal">
              <p>
                <b>Ready to order?</b>
                Continue online to order, or call us on {SITE.phoneDisplay}.
              </p>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <a className="btn btn-gold" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
                  Order Online <ArrowUpRight size={15} />
                </a>
                <a className="btn btn-outline-light" href={SITE.phoneHref}>
                  <Phone size={15} /> Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
