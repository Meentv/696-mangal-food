import { Star, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

// Selected genuine customer reviews, shown with their original star ratings.
// Excerpts are reproduced as written by the reviewers.
const REVIEWS = [
  { name: 'Ahmadullah Safi', stars: 5, text: 'Best kebabs.' },
  {
    name: 'Usman Latif',
    stars: 5,
    text: 'Food was really delicious and fresh, which is like that you are eating in Turkey.',
  },
  { name: 'Waqas', stars: 4, text: 'Delicious fresh food.' },
];

function Stars({ count }) {
  return (
    <span className="stars" role="img" aria-label={`Rated ${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={17}
          className={i < count ? 'star-on' : 'star-off'}
          fill={i < count ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Customer Reviews</p>
          <h2>
            Word from <em>our guests</em>
          </h2>
          <p className="lede">
            Selected customer reviews, shown with their original ratings.
            These reviews were posted on Restaurant Guru and were not
            submitted through this website.
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <blockquote className="review-card reveal" data-delay={i} key={r.name}>
              <Stars count={r.stars} />
              <p className="review-text">&ldquo;{r.text}&rdquo;</p>
              <footer className="review-meta">
                <span className="review-name">{r.name}</span>
                <span className="review-rating">{r.stars} star review</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="reviews-action reveal">
          <a
            className="btn btn-dark"
            href={SITE.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            All Reviews <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
