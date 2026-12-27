create extension if not exists "pgcrypto";

create type public.user_role as enum ('customer','agent','pressing_admin','super_admin');
create type public.order_status as enum ('received','collection_scheduled','collected','received_at_pressing','processing','washing_done','ironing','ready','out_for_delivery','delivered','cancelled');
create type public.payment_method as enum ('mobile_money','cash_on_delivery');
create type public.payment_status as enum ('pending','processing','paid','failed','refunded','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role public.user_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pressings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id),
  name text not null,
  slug text not null unique,
  description text,
  phone text,
  whatsapp text,
  address text,
  status text not null default 'pending',
  accent_color text default '#0FA66E',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pressing_members (
  id uuid primary key default gen_random_uuid(),
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null,
  unique(pressing_id,user_id)
);

create table public.pressing_services (
  id uuid primary key default gen_random_uuid(),
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  name text not null,
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.service_prices (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.pressing_services(id) on delete cascade,
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  price numeric(12,2) not null check (price >= 0),
  unique(service_id, pressing_id)
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  label text,
  address_line text not null,
  district text,
  latitude double precision,
  longitude double precision,
  created_at timestamptz not null default now()
);

create table public.time_slots (
  id uuid primary key default gen_random_uuid(),
  pressing_id uuid not null references public.pressings(id) on delete cascade,
  kind text not null check (kind in ('collection','delivery')),
  weekday integer not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  capacity integer not null default 10 check (capacity > 0),
  active boolean not null default true
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  customer_id uuid not null references public.customers(id),
  pressing_id uuid not null references public.pressings(id),
  status public.order_status not null default 'received',
  payment_method public.payment_method not null,
  subtotal numeric(12,2) not null check (subtotal >= 0),
  total numeric(12,2) not null check (total >= 0),
  collection_address text,
  collection_at timestamptz,
  delivery_at timestamptz,
  instructions text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  service_id uuid not null references public.pressing_services(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0),
  line_total numeric(12,2) not null check (line_total >= 0)
);

create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status public.order_status not null,
  changed_by uuid references public.profiles(id),
  note text,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  method public.payment_method not null,
  status public.payment_status not null default 'pending',
  amount numeric(12,2) not null check (amount >= 0),
  provider_reference text,
  received_by uuid references public.profiles(id),
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index orders_pressing_id_idx on public.orders(pressing_id);
create index orders_customer_id_idx on public.orders(customer_id);
create index orders_status_idx on public.orders(status);
create index payments_order_id_idx on public.payments(order_id);

alter table public.profiles enable row level security;
alter table public.pressings enable row level security;
alter table public.pressing_members enable row level security;
alter table public.orders enable row level security;
alter table public.payments enable row level security;
alter table public.notifications enable row level security;

create policy "public active pressings" on public.pressings for select using (status = 'active');
create policy "profiles are visible to themselves" on public.profiles for select using (auth.uid() = id);
create policy "customers read own orders" on public.orders for select using (
  customer_id in (select id from public.customers where profile_id = auth.uid())
);
create policy "pressing reads own orders" on public.orders for select using (
  pressing_id in (select pressing_id from public.pressing_members where user_id = auth.uid())
);
create policy "users read own notifications" on public.notifications for select using (auth.uid() = user_id);
