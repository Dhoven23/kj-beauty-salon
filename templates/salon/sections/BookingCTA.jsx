export default function BookingCTA({ config }) {
  const bookingUrl = config.booking_url || '#book';

  return (
    <section className="salon-booking-cta" id="book">
      <div className="salon-container">
        <h2>Ready for your next look?</h2>
        <p>
          Book online in minutes, or give us a call. We&apos;d love to have you in the chair.
        </p>
        <div className="salon-booking-cta-actions">
          <a
            href={bookingUrl}
            className="btn btn-light"
            target={config.booking_url ? '_blank' : undefined}
            rel="noreferrer"
          >
            Book Your Appointment
          </a>
          {config.phone && (
            <a href={`tel:${config.phone.replace(/\D/g, '')}`} className="salon-booking-phone">
              or call {config.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
