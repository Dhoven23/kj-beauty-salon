#!/usr/bin/env node

/**
 * Scaffold a new client config and insert into Supabase.
 *
 * Usage:
 *   node scripts/new-client.js \
 *     --name "Desert Bloom Salon" \
 *     --vertical salon \
 *     --slug desert-bloom \
 *     --phone "435-555-0192" \
 *     --address "123 Main St, St. George UT 84770" \
 *     --color "#C8A882"
 */

import { parseArgs } from 'node:util'
import { writeFileSync, existsSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const schema = require('../templates/_base/client.schema.json')

const VERTICAL_DEFAULTS = {
  salon: {
    font_heading: 'Playfair Display',
    font_body: 'Inter',
    hero: {
      headline: 'Hair that moves with you',
      subheadline: 'Expert color and cuts in the heart of St. George',
      cta_label: 'Book now',
      cta_href: '#contact'
    }
  },
  hvac: {
    font_heading: 'Inter',
    font_body: 'Inter',
    hero: {
      headline: 'Stay comfortable year-round',
      subheadline: 'Fast, reliable HVAC service across St. George',
      cta_label: 'Get a free quote',
      cta_href: '#contact'
    }
  },
  landscaping: {
    font_heading: 'DM Serif Display',
    font_body: 'DM Sans',
    hero: {
      headline: 'Your yard, transformed',
      subheadline: 'Landscaping and maintenance built for the high desert',
      cta_label: 'Request a quote',
      cta_href: '#contact'
    }
  },
  'auto-detailing': {
    font_heading: 'Inter',
    font_body: 'Inter',
    hero: {
      headline: 'Showroom clean, every time',
      subheadline: 'Mobile detailing that comes to you in St. George',
      cta_label: 'Book a detail',
      cta_href: '#contact'
    }
  },
  cleaning: {
    font_heading: 'Inter',
    font_body: 'Inter',
    hero: {
      headline: 'A cleaner home, guaranteed',
      subheadline: 'Trusted residential cleaning across Washington County',
      cta_label: 'Get a quote',
      cta_href: '#contact'
    }
  },
  'pest-control': {
    font_heading: 'Inter',
    font_body: 'Inter',
    hero: {
      headline: 'Pest-free, all year long',
      subheadline: 'Southern Utah\'s reliable pest control service',
      cta_label: 'Schedule service',
      cta_href: '#contact'
    }
  }
}

function accentFromPrimary(hex) {
  // Darken primary by ~30% for accent
  const n = parseInt(hex.slice(1), 16)
  const r = Math.max(0, ((n >> 16) & 0xff) - 60)
  const g = Math.max(0, ((n >> 8) & 0xff) - 60)
  const b = Math.max(0, (n & 0xff) - 60)
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')
}

async function main() {
  const { values } = parseArgs({
    options: {
      name: { type: 'string' },
      vertical: { type: 'string' },
      slug: { type: 'string' },
      phone: { type: 'string' },
      address: { type: 'string' },
      color: { type: 'string' },
      email: { type: 'string' },
      hours: { type: 'string' }
    }
  })

  const { name, vertical, slug, phone, address, color, email, hours } = values

  if (!name || !vertical || !slug || !phone || !address || !color) {
    console.error('Missing required args: --name --vertical --slug --phone --address --color')
    process.exit(1)
  }

  const defaults = VERTICAL_DEFAULTS[vertical]
  if (!defaults) {
    console.error(`Unknown vertical: ${vertical}. Valid: ${Object.keys(VERTICAL_DEFAULTS).join(', ')}`)
    process.exit(1)
  }

  const config = {
    slug,
    vertical,
    business_name: name,
    tagline: '',
    phone,
    address,
    email: email || '',
    hours: hours || 'Mon–Fri 8am–6pm',
    brand: {
      primary: color,
      accent: accentFromPrimary(color),
      font_heading: defaults.font_heading,
      font_body: defaults.font_body
    },
    hero: defaults.hero,
    services: [],
    gallery_urls: [],
    google_place_id: '',
    meta: {
      title: `${name} | St. George, UT`,
      description: `${name} — serving St. George and Washington County.`
    }
  }

  // Validate against schema
  const ajv = new Ajv()
  addFormats(ajv)
  const validate = ajv.compile(schema)
  if (!validate(config)) {
    console.error('Config validation failed:', validate.errors)
    process.exit(1)
  }

  // Write local JSON
  const outPath = path.join(__dirname, '..', 'clients', `${slug}.json`)
  if (existsSync(outPath)) {
    console.warn(`Warning: ${outPath} already exists — overwriting`)
  }
  writeFileSync(outPath, JSON.stringify(config, null, 2))
  console.log(`✓ Written: clients/${slug}.json`)

  // Insert into Supabase if env vars present
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey)
    const { error } = await supabase
      .from('clients')
      .upsert({ slug, config }, { onConflict: 'slug' })

    if (error) {
      console.error('Supabase insert failed:', error.message)
    } else {
      console.log(`✓ Inserted into Supabase: clients.${slug}`)
    }
  } else {
    console.log('ℹ  Supabase env vars not set — skipping DB insert')
  }

  console.log(`
Next steps:
  1. Add a CNAME record:  ${slug}.yourdomain.com → cname.vercel-dns.com
  2. Add the domain to your Vercel project
  3. Fill in services, gallery_urls, and google_place_id in clients/${slug}.json
  4. Run: node scripts/sync-client.js --slug ${slug}  (to push updates to Supabase)

Preview URL (once DNS propagates):
  https://${slug}.yourdomain.com
`)
}

main()
