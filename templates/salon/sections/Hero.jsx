// Fallback hero image for when config.gallery_urls is empty
const FALLBACK_HERO = 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&auto=format&fit=crop';

export default function Hero({ config }) {
  const heroImage = config.gallery_urls?.[0] || FALLBACK_HERO;
  const bookingUrl = config.booking_url || '#book';

  return (
    <section className="salon-hero">
      <div className="salon-hero-inner">
        <div className="salon-hero-content">
          <p className="salon-hero-eyebrow">{config.address}</p>
          <h1>{config.hero.headline}</h1>
          {config.hero.subheadline && (
            <p className="salon-hero-sub">{config.hero.subheadline}</p>
          )}
          <div className="salon-hero-actions">
            <a
              href={bookingUrl}
              className="btn btn-primary"
              target={config.booking_url ? '_blank' : undefined}
              rel="noreferrer"
            >
              Book an Appointment
            </a>
            <a href="#gallery" className="btn btn-outline">See Our Work</a>
          </div>
        </div>

        <div className="salon-hero-image">
          <img src={heroImage} alt={`${config.business_name} salon`} />
        </div>
      </div>
    </section>
  );
}
