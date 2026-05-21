# Salon Template

## Reference design
https://arraysalon.com/ — Array Salon, Salt Lake City UT

## Style direction
Warm & boutique — earthy neutrals, serif headings, friendly local-business feel.
Not copied; rebuilt from scratch in React adapting layout patterns only.

## Color palette
| Token            | Default value | Description            |
|------------------|---------------|------------------------|
| `--color-primary`| `#C8A882`     | Warm caramel           |
| `--color-accent` | `#6B4F3A`     | Espresso brown         |
| `--color-bg`     | `#FAF7F4`     | Warm off-white         |
| `--color-text`   | `#2C2218`     | Dark warm brown        |
| `--color-muted`  | `#8C7B6B`     | Medium warm brown      |

## Typography
- Heading: Playfair Display (Google Fonts)
- Body: Inter (Google Fonts)

## Sections (top → bottom)
1. **Header** — sticky nav, logo, Book Now CTA
2. **Hero** — headline, subheadline, dual CTAs, warm background
3. **ValueProps** — 3 pillars (honesty, expertise, experience)
4. **Services** — card grid from `config.services[]`
5. **Team** — stylist cards from `config.team[]`
6. **Testimonials** — star reviews from `config.testimonials[]`
7. **Gallery** — photo grid from `config.gallery_urls[]`
8. **BookingCTA** — full-width booking prompt
9. **Footer** — address, hours, phone, social links

## Vertical-specific config fields
Beyond the base schema, salon adds:
- `team[]` — array of stylist objects (name, title, bio, photo_url)
- `testimonials[]` — array of review objects (author, text, rating)
- `booking_url` — external booking link (e.g. StyleSeat, Vagaro)
- `value_props[]` — optional override of the 3 default pillars
