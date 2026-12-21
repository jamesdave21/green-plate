-- Skema Supabase untuk Green Plate
-- Jalankan seluruh isi file ini di Supabase Dashboard -> SQL Editor -> Run.

-- 1. Data harian per pengguna (catatan makan, target, profil, budget)
create table if not exists public.greenplate_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  logs jsonb not null default '{}'::jsonb,
  targets jsonb not null default '{}'::jsonb,
  profile jsonb not null default '{}'::jsonb,
  budget numeric not null default 35000,
  updated_at timestamptz not null default now()
);

alter table public.greenplate_state enable row level security;

drop policy if exists "state_select_own" on public.greenplate_state;
create policy "state_select_own" on public.greenplate_state
  for select using (auth.uid() = user_id);

drop policy if exists "state_insert_own" on public.greenplate_state;
create policy "state_insert_own" on public.greenplate_state
  for insert with check (auth.uid() = user_id);

drop policy if exists "state_update_own" on public.greenplate_state;
create policy "state_update_own" on public.greenplate_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "state_delete_own" on public.greenplate_state;
create policy "state_delete_own" on public.greenplate_state
  for delete using (auth.uid() = user_id);

-- 2. Resep komunitas (bisa dibaca semua orang, diubah hanya oleh pemiliknya)
create table if not exists public.greenplate_recipes (
  id text primary key,
  user_id uuid references auth.users (id) on delete set null,
  author_name text,
  author_username text,
  data jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.greenplate_recipes enable row level security;

drop policy if exists "recipes_select_all" on public.greenplate_recipes;
create policy "recipes_select_all" on public.greenplate_recipes
  for select using (true);

drop policy if exists "recipes_insert_own" on public.greenplate_recipes;
create policy "recipes_insert_own" on public.greenplate_recipes
  for insert with check (auth.uid() = user_id);

drop policy if exists "recipes_update_own" on public.greenplate_recipes;
create policy "recipes_update_own" on public.greenplate_recipes
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "recipes_delete_own" on public.greenplate_recipes;
create policy "recipes_delete_own" on public.greenplate_recipes
  for delete using (auth.uid() = user_id);

-- 3. Izin akses untuk role Supabase
grant select, insert, update, delete on public.greenplate_state to authenticated;
grant select on public.greenplate_recipes to anon, authenticated;
grant insert, update, delete on public.greenplate_recipes to authenticated;
