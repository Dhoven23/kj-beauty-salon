import { useState } from 'react';

export default function Header({ config }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingUrl = config.booking_url || '#book';

  return (
    <header className="salon-header">
      <div className="salon-header-inner">
        <a href="/" className="salon-logo">{config.business_name}</a>

        <nav className="salon-nav" aria-label="Main navigation">
          <a href="#services" className="salon-nav-link">Services</a>
          <a href="#team" className="salon-nav-link">Team</a>
          <a href="#gallery" className="salon-nav-link">Gallery</a>
          <a href="#contact" className="salon-nav-link">Contact</a>
          <a href={bookingUrl} className="btn btn-primary salon-nav-cta" target={config.booking_url ? '_blank' : undefined} rel="noreferrer">
            Book Now
          </a>
        </nav>

        <button
          className="salon-mobile-menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`salon-mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        <a href="#services" className="salon-nav-link" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#team" className="salon-nav-link" onClick={() => setMenuOpen(false)}>Team</a>
        <a href="#gallery" className="salon-nav-link" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="#contact" className="salon-nav-link" onClick={() => setMenuOpen(false)}>Contact</a>
        <a href={bookingUrl} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Book Now</a>
      </nav>
    </header>
  );
}
