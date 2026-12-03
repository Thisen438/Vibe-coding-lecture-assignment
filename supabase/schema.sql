-- Waitlist for Kottu Express. Visitors may only insert; nobody can read emails with the public key.
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique
    check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
-- Least privilege: drop Supabase's default grants, then allow only inserts from the public role.
revoke all on public.waitlist from anon, authenticated;
grant insert on public.waitlist to anon;

drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist"
  on public.waitlist for insert
  to anon
  with check (true);

-- Exposes only the number of signups, not the emails.
create or replace function public.waitlist_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$ select count(*) from public.waitlist $$;

revoke all on function public.waitlist_count() from public;
grant execute on function public.waitlist_count() to anon;

-- Signed-in users do not need the count.
revoke execute on function public.waitlist_count() from authenticated;
