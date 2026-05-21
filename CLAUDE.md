# STG Templates — Claude Code Instructions

## What this project is

A library of React/Next.js website templates for local service businesses in St. George, UT.
Each template is a pre-built site for a specific vertical (salon, HVAC, landscaping, etc.)
that can be demoed to a business owner and then customized with their real info.

All templates share a base component library and pull client-specific content from a
Supabase config row keyed to the client's subdomain.

---

## Directory structure

```
templates/
  _base/          shared components, hooks, styles used by all templates
  salon/          vertical-specific template
  hvac/
  landscaping/
  auto-detailing/
  cleaning/
  pest-control/

clients/          one JSON file per active client (gitignored in production)
scripts/          CLI utilities for scaffolding and deploying clients
supabase/         schema and RLS policies
```

---

## Adding a new template vertical

1. Copy an existing template folder as a starting point:
   `cp -r templates/salon templates/new-vertical`

2. Update `templates/new-vertical/TEMPLATE.md` with:
   - The reference design being adapted (URL)
   - Color palette
   - Section list specific to this vertical
   - Any vertical-specific components needed

3. Update the config schema in `templates/new-vertical/config.schema.json`
   if this vertical needs fields beyond the base schema.

4. Build out the sections in `templates/new-vertical/sections/`.
   Each section is a standalone React component that accepts `config` as a prop.

5. Wire sections together in `templates/new-vertical/index.jsx`.

---

## Adding a new client

Run the scaffold script:

```bash
node scripts/new-client.js \
  --name "Desert Bloom Salon" \
  --vertical salon \
  --slug desert-bloom \
  --phone "435-555-0192" \
  --address "123 Main St, St. George UT 84770" \
  --color "#C8A882"
```

This will:
- Create `clients/desert-bloom.json` with the full config
- Insert a row into Supabase (requires SUPABASE_URL and SUPABASE_SERVICE_KEY in .env)
- Print the Vercel subdomain setup instructions

---

## Client config shape

Every client config must satisfy `templates/_base/client.schema.json`.
Key fields:

```json
{
  "slug": "desert-bloom",
  "vertical": "salon",
  "business_name": "Desert Bloom Salon",
  "tagline": "St. George's premier color studio",
  "phone": "435-555-0192",
  "address": "123 Main St, St. George UT 84770",
  "email": "hello@desertbloomsalon.com",
  "hours": "Mon–Sat 9am–6pm",
  "brand": {
    "primary": "#C8A882",
    "accent": "#6B4F3A",
    "font_heading": "Playfair Display",
    "font_body": "Inter"
  },
  "hero": {
    "headline": "Hair that moves with you",
    "subheadline": "Color, cuts, and care in the heart of St. George"
  },
  "services": [],
  "gallery_urls": [],
  "google_place_id": "",
  "meta": {
    "title": "Desert Bloom Salon | St. George, UT",
    "description": ""
  }
}
```

---

## Routing model

The production Next.js app reads the incoming subdomain on every request:

```
desert-bloom.yourdomain.com  →  slug = "desert-bloom"  →  fetch config from Supabase  →  render salon template
```

Middleware handles the subdomain extraction. The template is selected via `config.vertical`.
Adding a new client is a database insert + a DNS CNAME — no new deployment needed.

---

## Working with templates

When building or editing a template section:
- Accept the full `config` object as a prop — never hardcode client data
- Use CSS custom properties for brand colors (`--color-primary`, `--color-accent`)
  set by the root layout from `config.brand`
- Images come from `config.gallery_urls[]` or Unsplash fallbacks defined per vertical
- Keep sections self-contained — no cross-section imports

When referencing a design from another city:
- Note the reference URL in `TEMPLATE.md`
- Rebuild from scratch in React — do not copy external code
- Adapt layout, not content

---

## Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=          # server-side only, never expose to client
NEXT_PUBLIC_ROOT_DOMAIN=       # e.g. myagency.com
```

---

## Supabase tables

- `clients` — one row per client, stores full config JSON
- `dashboard_metrics` — time-series data for client dashboards
- `integrations` — per-client integration credentials (encrypted)

See `supabase/schema.sql` for full definitions and RLS policies.

---

## Deploy checklist for a new client

- [ ] Config JSON created and validated against schema
- [ ] Row inserted into Supabase `clients` table
- [ ] Client's domain/subdomain CNAME pointed at Vercel
- [ ] Domain added to Vercel project
- [ ] Google Business Profile scraped for photos + hours
- [ ] Preview link sent to client before in-person meeting
