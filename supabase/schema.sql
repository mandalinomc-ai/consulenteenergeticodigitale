-- Consulente energetico digitale — schema Supabase (SQL Editor)
-- Esegui l'intero script su un progetto Supabase vuoto o adattalo.

create extension if not exists "pgcrypto";

-- Tabella lead
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  provincia text not null,
  tipo_utenza text not null
    check (tipo_utenza in ('domestica', 'business', 'condominio')),
  url_bolletta text,
  risparmio_stimato numeric(14, 2),
  pun_estratto numeric(14, 6),
  psv_estratto numeric(14, 6),
  status text not null default 'nuovo'
    check (status in ('nuovo', 'venduto')),
  consensi_gdpr jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index leads_provincia_idx on public.leads (provincia);
create index leads_status_idx on public.leads (status);
create index leads_created_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- Inserimento lead solo da client autenticato con anon key (form pubblico).
-- La dashboard admin usa la service role (bypass RLS) lato server.
create policy "allow public insert leads"
  on public.leads
  for insert
  to anon
  with check (true);

-- Opzionale: consenti lettura solo a utenti autenticati (es. ruolo admin JWT).
-- Per semplicità non abilitiamo select per anon; l'admin usa service_role.

-- Bucket privato per bollette (PDF/JPG). Upload da Server Action con service_role.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'bollette',
  'bollette',
  false,
  5242880,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']::text[]
)
on conflict (id) do update set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Nessuna policy su storage.objects: accesso solo tramite chiave service_role dal backend.

comment on table public.leads is 'Lead generation Consulente energetico digitale';
comment on column public.leads.consensi_gdpr is 'JSON: privacy, analisi_bolletta, cessione_terzi';
