import { Flame, Wheat, HandPlatter } from 'lucide-react';

const POINTS = [
  {
    icon: Flame,
    title: 'Cooked over charcoal',
    text: 'Shish, kofte, wings and chops grilled the Turkish way, with the smoke and char that comes with it.',
  },
  {
    icon: Wheat,
    title: 'Bread, rice or bulgur',
    text: 'Grills and doner plates come with salad, bread and your choice of rice or bulgur, plus garlic and chilli sauce.',
  },
  {
    icon: HandPlatter,
    title: 'Made for sharing',
    text: 'Mixed grills, cold starter platters and the Mangal Family Special are built for the middle of the table.',
  },
];

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-media reveal">
            <img
              className="img-main"
              src="/images/interior.jpg"
              alt="Inside 696 Mangal, the serving counter with the grill and display fridges"
              loading="lazy"
            />
            <img
              className="img-small"
              src="/images/feast.jpg"
              alt="A table at 696 Mangal with a mixed grill, soups, flatbread and ayran"
              loading="lazy"
            />
          </div>

          <div className="story-copy">
            <p className="eyebrow reveal">Our Story</p>
            <h2 className="reveal" data-delay="1" style={{ marginTop: '1rem' }}>
              Traditional Turkish food, <em>served simply</em> and well
            </h2>
            <p className="reveal" data-delay="2">
              696 Mangal is a Turkish restaurant and grill house on Fulham Road.
              Behind the gold lettering you will find an open counter, the smell of
              charcoal, and a menu built around doner kebabs, grilled skewers and
              the cold and hot starters that begin most Turkish meals.
            </p>
            <p className="reveal" data-delay="2">
              It is a place for a proper sit-down mixed grill, a quick doner wrap
              on the way home, or a family spread of hummus, tarama, cacik and
              warm bread to tear and share. <strong>Eat in or take away</strong>,
              just as the sign outside says.
            </p>
            <ul className="story-points reveal" data-delay="3">
              {POINTS.map((p) => (
                <li key={p.title}>
                  <p.icon />
                  <div><b>{p.title}.</b> <span>{p.text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
