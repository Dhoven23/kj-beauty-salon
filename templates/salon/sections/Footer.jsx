export default function Footer({ config }) {
  const year = new Date().getFullYear();
  const instagramUrl = config.instagram_handle
    ? `https://instagram.com/${config.instagram_handle.replace('@', '')}`
    : null;

  return (
    <footer className="salon-footer" id="contact">
      <div className="salon-footer-inner">
        <div>
          <p className="salon-footer-brand-name">{config.business_name}</p>
          {config.tagline && <p className="salon-footer-tagline">{config.tagline}</p>}
          <div className="salon-footer-social">
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
            )}
            {config.facebook_url && (
              <a href={config.facebook_url} target="_blank" rel="noreferrer">Facebook</a>
            )}
          </div>
        </div>

        <div className="salon-footer-col">
          <h4>Visit Us</h4>
          <address>
            {config.address.split(',').map((line, i) => (
              <span key={i}>{line.trim()}<br /></span>
            ))}
            {config.phone && (
              <a href={`tel:${config.phone.replace(/\D/g, '')}`} style={{ color: 'inherit' }}>
                {config.phone}
              </a>
            )}
            {config.email && (
              <><br />
              <a href={`mailto:${config.email}`} style={{ color: 'inherit' }}>{config.email}</a></>
            )}
          </address>
        </div>

        <div className="salon-footer-col">
          <h4>Hours</h4>
          <p style={{ whiteSpace: 'pre-line' }}>{config.hours || 'Call us for current hours.'}</p>
        </div>
      </div>

      <div className="salon-footer-bottom">
        <span>© {year} {config.business_name}. All rights reserved.</span>
        <span>St. George, UT</span>
      </div>
    </footer>
  );
}
