-- =============================================================================
-- Supabase Schema for Wedding Invitation: Fahri & Syarah
-- Run this entire script inside: Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================

-- 1. Create RSVP & Wishes table with strict input validation
create table if not exists public.rsvp_wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 60),
  attendance text not null check (attendance in ('hadir', 'tidak_hadir')),
  guests smallint not null default 1 check (guests between 0 and 10),
  message text not null check (char_length(trim(message)) between 1 and 320),
  created_at timestamptz not null default now()
);

-- 2. Index for fast chronological listing
create index if not exists rsvp_wishes_created_at_idx
  on public.rsvp_wishes (created_at desc);

-- 3. Enable Row Level Security (RLS)
alter table public.rsvp_wishes enable row level security;

-- 4. Public read policy (guests can view all wishes)
drop policy if exists "Public can read rsvp wishes" on public.rsvp_wishes;
create policy "Public can read rsvp wishes"
  on public.rsvp_wishes
  for select
  to anon, authenticated
  using (true);

-- 5. Public insert policy (guests can submit new valid RSVP/wishes only)
-- Note: UPDATE and DELETE are intentionally omitted so public visitors cannot edit or delete entries.
drop policy if exists "Public can insert rsvp wishes" on public.rsvp_wishes;
create policy "Public can insert rsvp wishes"
  on public.rsvp_wishes
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 1 and 60
    and attendance in ('hadir', 'tidak_hadir')
    and (
      (attendance = 'hadir' and guests between 1 and 10)
      or (attendance = 'tidak_hadir' and guests = 0)
    )
    and char_length(trim(message)) between 1 and 320
  );

-- 6. Enable Realtime so new wishes appear live for all open guests
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'rsvp_wishes'
  ) then
    alter publication supabase_realtime add table public.rsvp_wishes;
  end if;
end $$;
