const FALLBACK_REVIEWS = [
  {
    author: 'Megan L.',
    rating: 5,
    text: "I've been going here for two years and I would never go anywhere else. Jordan really listens and the results speak for themselves. My color lasts so long.",
  },
  {
    author: 'Bri K.',
    rating: 5,
    text: "Casey fixed a cut I'd been living with for months. I walked out feeling like a different person. Prices are fair and the vibe is so relaxed.",
  },
  {
    author: 'Toni S.',
    rating: 5,
    text: "As someone with curly hair I've had so many bad experiences. Not here. They actually know what they're doing and I left with the best curls of my life.",
  },
];

function Stars({ rating = 5 }) {
  return (
    <div className="salon-stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </div>
  );
}

export default function Testimonials({ config }) {
  const reviews = config.testimonials?.length ? config.testimonials : FALLBACK_REVIEWS;

  return (
    <section className="salon-section salon-testimonials" id="reviews">
      <div className="salon-container">
        <p className="salon-section-label">Client love</p>
        <h2 className="salon-section-title">What people are saying</h2>

        <div className="salon-testimonials-grid">
          {reviews.map((review, i) => (
            <div key={i} className="salon-testimonial-card">
              <Stars rating={review.rating ?? 5} />
              <p className="salon-testimonial-text">"{review.text}"</p>
              <p className="salon-testimonial-author">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
