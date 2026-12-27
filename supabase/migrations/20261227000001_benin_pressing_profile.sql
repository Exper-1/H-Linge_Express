alter table public.pressings
  add column if not exists logo_url text,
  add column if not exists cover_url text,
  add column if not exists zones text[] not null default '{}'::text[],
  add column if not exists opening_hours jsonb not null default '{}'::jsonb,
  add column if not exists estimated_delay text,
  add column if not exists timezone text not null default 'Africa/Porto-Novo',
  add column if not exists whatsapp text;

create table if not exists public.pressing_photos (
  id uuid primary key default gen_random_uuid(),
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  url text not null,
  alt text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique(order_id)
);

alter table public.pressing_photos enable row level security;
alter table public.reviews enable row level security;

create policy "public active pressing photos" on public.pressing_photos for select using (
  pressing_id in (select id from public.pressings where status = 'active')
);

create policy "public approved pressing reviews" on public.reviews for select using (
  pressing_id in (select id from public.pressings where status = 'active')
);
