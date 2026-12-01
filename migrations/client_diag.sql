-- What a phone reports about its screen when the keyboard closes (viewport sizes and where the bottom bar sits), so a
-- bar left floating by iOS can be diagnosed from real numbers. No customer or sales data. Members can add rows; only the owner can read.
create table if not exists public.client_diag (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid default auth.uid(),
  kind text not null default 'vv' check (length(kind) <= 20),
  data jsonb not null check (pg_column_size(data) < 16000)
);
alter table public.client_diag enable row level security;
drop policy if exists client_diag_insert on public.client_diag;
create policy client_diag_insert on public.client_diag for insert to authenticated with check ((select public.is_member()));
drop policy if exists client_diag_owner_read on public.client_diag;
create policy client_diag_owner_read on public.client_diag for select to authenticated using ((select public.is_owner()));
revoke all on public.client_diag from anon;
