import { Flame } from 'lucide-react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Story from './components/Story';
import Signature from './components/Signature';
import MenuSection from './components/MenuSection';
import Gallery from './components/Gallery';
import Atmosphere from './components/Atmosphere';
import Reviews from './components/Reviews';
import { OrderBand, Contact } from './components/OrderContact';
import Footer from './components/Footer';
import { useReveal } from './hooks/useReveal';

function Strip() {
  const items = [
    ['Charcoal Grill', 'Shish · Kofte · Wings'],
    ['Doner Kebabs', 'Lamb · Chicken · Mix'],
    ['Cold Starters', 'Hummus · Tarama · Cacik'],
    ['Hot Starters', 'Halloumi · Sucuk · Borek'],
    ['Eat In · Take Away', 'Fulham Road, SW6'],
  ];
  return (
    <div className="strip" aria-hidden="true">
      <div className="container strip-inner">
        {items.map(([t, s]) => (
          <div className="strip-item" key={t}>
            <small>{s}</small>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function MotifDivider() {
  return (
    <div className="container" aria-hidden="true">
      <div className="motif" style={{ padding: '0.4rem 0 0' }}>
        <Flame size={18} />
      </div>
    </div>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Story />
        <MotifDivider />
        <Signature />
        <MenuSection />
        <Gallery />
        <Atmosphere />
        <Reviews />
        <OrderBand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
