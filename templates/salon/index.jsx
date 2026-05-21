import './salon.css';
import Header from './sections/Header';
import Hero from './sections/Hero';
import ValueProps from './sections/ValueProps';
import Services from './sections/Services';
import Team from './sections/Team';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import BookingCTA from './sections/BookingCTA';
import Footer from './sections/Footer';

export default function SalonTemplate({ config }) {
  const { brand = {} } = config;

  const cssVars = {
    '--color-primary': brand.primary || '#C8A882',
    '--color-accent': brand.accent || '#6B4F3A',
    '--font-heading': brand.font_heading ? `'${brand.font_heading}', Georgia, serif` : undefined,
    '--font-body': brand.font_body ? `'${brand.font_body}', system-ui, sans-serif` : undefined,
  };

  // Strip undefined values so we don't write empty custom properties
  const style = Object.fromEntries(Object.entries(cssVars).filter(([, v]) => v != null));

  return (
    <div className="salon" style={style}>
      <Header config={config} />
      <main>
        <Hero config={config} />
        <ValueProps config={config} />
        <Services config={config} />
        <Team config={config} />
        <Testimonials config={config} />
        <Gallery config={config} />
        <BookingCTA config={config} />
      </main>
      <Footer config={config} />
    </div>
  );
}
