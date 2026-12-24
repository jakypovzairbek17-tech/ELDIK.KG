-- ELDIK.KG — database schema and security rules (Row Level Security).
-- Supabase → SQL Editor. Safe to read as documentation; written for a fresh project.

create schema if not exists private;
create table if not exists private.admins (email text primary key);
-- insert into private.admins (email) values ('<admin email>');

create table if not exists public.products (
  id bigint generated always as identity primary key,
  sku text not null unique, category text not null,
  name_ru text not null, name_en text, name_ky text,
  price integer not null check (price >= 0), old_price integer check (old_price is null or old_price >= 0),
  render text not null default 'cube', in_stock boolean not null default true,
  tag text check (tag in ('hit','new','sale') or tag is null),
  sort integer not null default 0, active boolean not null default true,
  created_at timestamptz not null default now(),
  image_url text check (image_url is null or image_url ~ '^https://'),
  sub text, description text, specs text, i18n jsonb
);
create table if not exists public.phones (
  id bigint generated always as identity primary key,
  brand text not null check (brand in ('ip','sm','rd')), model text not null, price_text text not null,
  spec text, kind text not null default 'base' check (kind in ('base','pro','max')),
  color text not null default '#888888', cam text not null default 'v2', tag text,
  sort integer not null default 0, active boolean not null default true,
  image_url text check (image_url is null or image_url ~ '^https://'),
  description text, specs text, i18n jsonb, unique (brand, model)
);
create table if not exists public.orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  customer_name text check (char_length(customer_name) <= 120),
  phone text check (char_length(phone) <= 40),
  city text check (char_length(city) <= 80),
  address text check (char_length(address) <= 300),
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  total integer not null check (total >= 0),
  lang text check (lang in ('ru','en','ky')),
  status text not null default 'new' check (status in ('new','confirmed','shipped','done','cancelled')),
  user_id uuid references auth.users(id) on delete set null,
  delivery text default 'delivery', payment text default 'cash', comment text
);
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('consult','return','dealer','sell','budget','phone_ask','other')),
  phone text check (char_length(phone) <= 40), name text check (char_length(name) <= 120),
  payload jsonb not null default '{}' check (pg_column_size(payload) < 8000),
  status text not null default 'new'
);
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (char_length(full_name) <= 120), phone text check (char_length(phone) <= 40),
  city text check (char_length(city) <= 80), address text check (char_length(address) <= 300),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path to '' as $$
  select exists (select 1 from private.admins a join auth.users u on lower(u.email) = lower(a.email)
                 where u.id = (select auth.uid()) and u.email_confirmed_at is not null);
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, left(new.raw_user_meta_data->>'full_name',120), left(new.raw_user_meta_data->>'phone',40))
  on conflict (id) do nothing;
  return new;
end $$;
create or replace trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- The only way to create an order: the function validates name, phone, items and address.
create or replace function public.place_order(p jsonb) returns bigint
language plpgsql security definer set search_path to '' as $$
declare
  new_id bigint;
  v_name text := left(trim(coalesce(p->>'name','')), 120);
  v_phone text := left(trim(coalesce(p->>'phone','')), 32);
  v_delivery text := case when p->>'delivery' = 'pickup' then 'pickup' else 'delivery' end;
  v_payment text := case when p->>'payment' = 'qr' then 'qr' else 'cash' end;
  v_items jsonb := coalesce(p->'items', '[]'::jsonb);
begin
  if v_name = '' then raise exception 'name required'; end if;
  if v_phone !~ '^\+996 ?\d{3} ?\d{3} ?\d{3}$' then raise exception 'bad phone'; end if;
  if jsonb_typeof(v_items) <> 'array' or jsonb_array_length(v_items) = 0 or jsonb_array_length(v_items) > 100 then raise exception 'bad items'; end if;
  if v_delivery = 'delivery' and trim(coalesce(p->>'address','')) = '' then raise exception 'address required'; end if;
  insert into public.orders (customer_name, phone, city, address, items, total, lang, status, user_id, delivery, payment, comment)
  values (v_name, v_phone, left(p->>'city', 60), left(p->>'address', 300), v_items,
          greatest(0, coalesce((p->>'total')::int, 0)), left(coalesce(p->>'lang','ru'), 5), 'new', auth.uid(),
          v_delivery, v_payment, left(p->>'comment', 500))
  returning id into new_id;
  return new_id;
end $$;
-- Orders require a signed-in account.
revoke execute on function public.place_order(jsonb) from public, anon;
grant execute on function public.place_order(jsonb) to authenticated;

/* ---------- Row Level Security ---------- */
alter table public.products enable row level security;
alter table public.phones enable row level security;
alter table public.orders enable row level security;
alter table public.leads enable row level security;
alter table public.profiles enable row level security;

-- catalog: everyone reads active rows, only the admin changes them
create policy "public read active products" on public.products for select to anon, authenticated using (active);
create policy "admin read all products" on public.products for select to authenticated using ((select public.is_admin()));
create policy "admin insert products" on public.products for insert to authenticated with check ((select public.is_admin()));
create policy "admin update products" on public.products for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin delete products" on public.products for delete to authenticated using ((select public.is_admin()));
create policy "public read active phones" on public.phones for select to anon, authenticated using (active);
create policy "admin read all phones" on public.phones for select to authenticated using ((select public.is_admin()));
create policy "admin insert phones" on public.phones for insert to authenticated with check ((select public.is_admin()));
create policy "admin update phones" on public.phones for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin delete phones" on public.phones for delete to authenticated using ((select public.is_admin()));

-- orders: no anonymous read; a signed-in customer sees own orders, the admin sees all. No direct insert (see place_order).
create policy "own orders read" on public.orders for select to authenticated using (user_id = (select auth.uid()));
create policy "admin read orders" on public.orders for select to authenticated using ((select public.is_admin()));
create policy "admin update orders" on public.orders for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- leads: visitors can only send, only the admin reads
create policy "anyone can send lead" on public.leads for insert to anon, authenticated with check (status = 'new');
create policy "admin read leads" on public.leads for select to authenticated using ((select public.is_admin()));
create policy "admin update leads" on public.leads for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- profiles: each user sees and edits only their own
create policy "own profile read" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "own profile insert" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- product photos (storage bucket "products"): only the admin uploads
create policy "admin upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'products' and (select public.is_admin()));
create policy "admin update product images" on storage.objects for update to authenticated using (bucket_id = 'products' and (select public.is_admin()));
create policy "admin delete product images" on storage.objects for delete to authenticated using (bucket_id = 'products' and (select public.is_admin()));

-- Season decoration chosen in the admin panel (/admin/season).
create table if not exists public.site_settings (
  id boolean primary key default true check (id),
  season text not null default 'winter' check (season in ('winter','spring','summer','autumn','off')),
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (true) on conflict (id) do nothing;
alter table public.site_settings enable row level security;
revoke all on public.site_settings from anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant update (season, updated_at) on public.site_settings to authenticated;
drop policy if exists "settings read" on public.site_settings;
create policy "settings read" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "settings admin update" on public.site_settings;
create policy "settings admin update" on public.site_settings for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
