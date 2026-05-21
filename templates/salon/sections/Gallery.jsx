// Unsplash fallbacks for the salon vertical
const FALLBACK_GALLERY = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&auto=format&fit=crop',
];

export default function Gallery({ config }) {
  const images = config.gallery_urls?.length ? config.gallery_urls : FALLBACK_GALLERY;
  const displayed = images.slice(0, 5);

  return (
    <section className="salon-section salon-gallery" id="gallery">
      <div className="salon-container">
        <p className="salon-section-label">Our work</p>
        <h2 className="salon-section-title">Fresh out of the chair</h2>
        <p className="salon-section-subtitle">A look at some recent results. Follow us on Instagram for more.</p>

        <div className="salon-gallery-grid">
          {displayed.map((url, i) => (
            <div key={i} className="salon-gallery-item">
              <img
                src={url}
                alt={`${config.business_name} salon work ${i + 1}`}
                loading="lazy"
              />
            </div>
          ))}
          {displayed.length < 5 && Array.from({ length: 5 - displayed.length }).map((_, i) => (
            <div key={`ph-${i}`} className="salon-gallery-item">
              <div className="salon-gallery-item-placeholder">Photo</div>
            </div>
          ))}
        </div>

        {config.instagram_handle && (
          <p style={{ marginTop: '1.75rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            Follow{' '}
            <a
              href={`https://instagram.com/${config.instagram_handle.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--color-accent)', fontWeight: 600 }}
            >
              @{config.instagram_handle.replace('@', '')}
            </a>
            {' '}on Instagram for daily inspiration.
          </p>
        )}
      </div>
    </section>
  );
}
