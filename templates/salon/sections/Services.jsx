const FALLBACK_SERVICES = [
  { name: 'Color', description: 'Full color, balayage, highlights, and color correction by certified colorists.', price: 'Starting at $85' },
  { name: 'Cuts', description: "Precision cuts for all hair types. We listen first, then cut — every time.", price: 'Starting at $45' },
  { name: 'Blowout & Styling', description: 'Special occasion or just because. Leave looking and feeling your best.', price: 'Starting at $35' },
  { name: 'Treatments', description: 'Deep conditioning, keratin, and bond-building treatments for healthier hair.', price: 'Starting at $55' },
  { name: 'Extensions', description: 'Tape-in and hand-tied extensions matched and installed for a seamless look.', price: 'Consultation required' },
  { name: 'Waxing', description: 'Face and brow waxing to frame your look and finish the appointment right.', price: 'Starting at $18' },
];

export default function Services({ config }) {
  const services = config.services?.length ? config.services : FALLBACK_SERVICES;
  const bookingUrl = config.booking_url || '#book';

  return (
    <section className="salon-section salon-services" id="services">
      <div className="salon-container">
        <div className="salon-services-header">
          <div>
            <p className="salon-section-label">What we offer</p>
            <h2 className="salon-section-title">Our Services</h2>
          </div>
          <a
            href={bookingUrl}
            className="btn btn-primary"
            target={config.booking_url ? '_blank' : undefined}
            rel="noreferrer"
          >
            Book Now
          </a>
        </div>

        <div className="salon-services-grid">
          {services.map((service) => (
            <div key={service.name} className="salon-service-card">
              <p className="salon-service-name">{service.name}</p>
              {service.description && (
                <p className="salon-service-description">{service.description}</p>
              )}
              {service.price && (
                <p className="salon-service-price">{service.price}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
