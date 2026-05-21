-- STG Templates — Supabase schema
-- Run this in the Supabase SQL editor

-- ─────────────────────────────────────────
-- clients
-- One row per active client site
-- ─────────────────────────────────────────
create table if not exists clients (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  config      jsonb not null,
  active      boolean not null default true,
  plan        text not null default 'hosting',   -- 'hosting' | 'dashboard'
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- index for subdomain lookup (hot path on every request)
create index if not exists clients_slug_idx on clients (slug) where active = true;

-- auto-update updated_at
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger clients_updated_at
  before update on clients
  for each row execute function set_updated_at();


-- ─────────────────────────────────────────
-- dashboard_metrics
-- Time-series data for client dashboards
-- ─────────────────────────────────────────
create table if not exists dashboard_metrics (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references clients (id) on delete cascade,
  metric      text not null,      -- 'revenue', 'jobs_completed', 'leads', 'reviews_avg'
  value       numeric not null,
  recorded_at timestamptz not null default now()
);

create index if not exists metrics_client_metric_idx
  on dashboard_metrics (client_id, metric, recorded_at desc);


-- ─────────────────────────────────────────
-- integrations
-- Per-client third-party credentials
-- Store encrypted — never put raw API keys here
-- ─────────────────────────────────────────
create table if not exists integrations (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references clients (id) on delete cascade,
  provider    text not null,      -- 'google_business', 'quickbooks', 'jobber', 'stripe'
  credentials jsonb not null,     -- encrypted at app layer before insert
  created_at  timestamptz not null default now()
);

create unique index if not exists integrations_client_provider_idx
  on integrations (client_id, provider);


-- ─────────────────────────────────────────
-- RLS policies
-- ─────────────────────────────────────────

-- clients: public read for active rows (subdomain routing needs this)
alter table clients enable row level security;

create policy "public can read active clients"
  on clients for select
  using (active = true);

-- service role has full access (used by scripts and server-side code)
-- no additional policy needed — service key bypasses RLS

-- dashboard_metrics: clients can only read their own
alter table dashboard_metrics enable row level security;

create policy "clients read own metrics"
  on dashboard_metrics for select
  using (
    client_id = (
      select id from clients
      where slug = current_setting('app.current_slug', true)
        and active = true
    )
  );

-- integrations: service role only (never exposed to client)
alter table integrations enable row level security;
-- no public policies — service key only
