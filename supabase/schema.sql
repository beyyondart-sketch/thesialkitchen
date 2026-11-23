-- MEHFIL — optional Supabase schema
-- Run in the Supabase SQL editor. Row Level Security is enabled with NO public
-- policies: only the server (service role key, used in Server Actions) can write.

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  reservation_date date not null,
  reservation_time text not null,
  guests int not null check (guests between 1 and 50),
  occasion text,
  dietary text,
  message text,
  status text not null default 'requested' check (status in ('requested','confirmed','declined','cancelled'))
);

create table if not exists public.private_dining_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  event_type text not null,
  event_date date not null,
  guests int not null,
  budget text,
  message text
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

alter table public.reservations enable row level security;
alter table public.private_dining_enquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;
