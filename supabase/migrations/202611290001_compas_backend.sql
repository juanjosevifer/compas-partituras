-- Compás: submissions and contribution-based access.
-- Run this migration in the Supabase SQL editor for the Compás project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.score_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 120),
  composer text not null check (char_length(trim(composer)) between 1 and 100),
  source_url text not null,
  license_code text not null check (license_code in ('public_domain_es','cc0','cc_by','cc_by_sa','other_open')),
  storage_path text not null unique,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  review_note text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

create index if not exists score_submissions_user_status_idx
  on public.score_submissions(user_id, status);
create index if not exists score_submissions_catalog_idx
  on public.score_submissions(status, created_at desc);

alter table public.profiles enable row level security;
alter table public.score_submissions enable row level security;

drop policy if exists "profiles_read_own" on public.profiles;
create policy "profiles_read_own" on public.profiles
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "submissions_read_own_or_approved" on public.score_submissions;
create policy "submissions_read_own_or_approved" on public.score_submissions
  for select to authenticated using (
    user_id = (select auth.uid()) or status = 'approved'
  );

drop policy if exists "submit_own_pending_score" on public.score_submissions;
create policy "submit_own_pending_score" on public.score_submissions
  for insert to authenticated with check (
    user_id = (select auth.uid()) and status = 'pending'
  );

-- Users cannot approve, reject, edit, or delete records through the public app.
revoke update, delete on public.score_submissions from anon, authenticated;
revoke insert, update, delete on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert on public.score_submissions to authenticated;
grant select on public.score_submissions to anon;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_compas on auth.users;
create trigger on_auth_user_created_compas
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

create or replace function public.my_contribution_status()
returns table (approved_count bigint, required_count integer, access_granted boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::bigint, 2, count(*) >= 2
  from public.score_submissions
  where user_id = (select auth.uid()) and status = 'approved';
$$;

revoke all on function public.my_contribution_status() from public;
grant execute on function public.my_contribution_status() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('score-submissions', 'score-submissions', false, 15728640, array['application/pdf'])
on conflict (id) do update set
  public = false,
  file_size_limit = 15728640,
  allowed_mime_types = array['application/pdf'];

drop policy if exists "upload_pdf_to_own_folder" on storage.objects;
create policy "upload_pdf_to_own_folder" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'score-submissions'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "read_own_or_approved_score_pdf" on storage.objects;
create policy "read_own_or_approved_score_pdf" on storage.objects
  for select to authenticated using (
    bucket_id = 'score-submissions'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or exists (
        select 1 from public.score_submissions s
        where s.storage_path = name and s.status = 'approved'
      )
    )
  );

drop policy if exists "read_approved_score_pdf_public" on storage.objects;
create policy "read_approved_score_pdf_public" on storage.objects
  for select to anon using (
    bucket_id = 'score-submissions'
    and exists (
      select 1 from public.score_submissions s
      where s.storage_path = name and s.status = 'approved'
    )
  );

-- Manual moderation is performed in Supabase Studio. Only a trusted project
-- administrator can change status/review fields there; browser clients cannot.
