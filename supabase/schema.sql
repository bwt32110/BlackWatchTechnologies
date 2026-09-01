-- ============================================================================
-- BlackWatch Technologies — Client Portal database schema
-- Run this once in your Supabase project:  SQL Editor → New query → paste → Run
-- ============================================================================

-- ── Admin allow-list ────────────────────────────────────────────────────────
-- Any user who signs up with an email in this table gets admin access.
-- IMPORTANT: keep this in sync with NEXT_PUBLIC_ADMIN_EMAILS in your .env.local
create table if not exists public.admin_emails (
  email text primary key
);

-- >>> CHANGE THIS to the email you (the owner) will sign up with <<<
insert into public.admin_emails (email)
values ('technologiesblackwatch@gmail.com')
on conflict (email) do nothing;

-- ── Profiles ────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  email      text,
  phone      text,
  company    text,
  role       text not null default 'client',
  created_at timestamptz not null default now()
);

-- ── Projects ────────────────────────────────────────────────────────────────
create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  service      text not null,
  title        text not null,
  description  text not null,
  budget_range text,
  status       text not null default 'new',
  quoted_price text,
  admin_notes  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists projects_user_id_idx on public.projects(user_id);
create index if not exists projects_status_idx  on public.projects(status);

-- ── Helper: is the current user an admin? ───────────────────────────────────
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_emails
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ── Auto-create a profile row when a user signs up ──────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone, company, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.email,
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'company',
    case
      when exists (
        select 1 from public.admin_emails
        where lower(email) = lower(new.email)
      ) then 'admin'
      else 'client'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Keep updated_at fresh on projects ───────────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_touch on public.projects;
create trigger projects_touch
  before update on public.projects
  for each row execute function public.touch_updated_at();

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles     enable row level security;
alter table public.projects     enable row level security;
alter table public.admin_emails enable row level security;
-- (no policies on admin_emails => no direct client access; is_admin() reads it
--  via SECURITY DEFINER, bypassing RLS.)

-- Profiles: a user sees/edits their own row; admins see all.
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- Projects: clients create + read their own; admins read + update everything.
drop policy if exists "projects_insert_own" on public.projects;
create policy "projects_insert_own" on public.projects
  for insert with check (user_id = auth.uid());

drop policy if exists "projects_select_own_or_admin" on public.projects;
create policy "projects_select_own_or_admin" on public.projects
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "projects_update_admin" on public.projects;
create policy "projects_update_admin" on public.projects
  for update using (public.is_admin()) with check (public.is_admin());

-- Optional: let a client edit their own request while it's still brand new.
drop policy if exists "projects_update_own_new" on public.projects;
create policy "projects_update_own_new" on public.projects
  for update using (user_id = auth.uid() and status = 'new')
  with check (user_id = auth.uid());

-- ============================================================================
-- Done. After you sign up with the owner email, that account will be admin.
-- To promote another existing user later:
--   insert into public.admin_emails(email) values ('someone@example.com');
--   update public.profiles set role='admin' where email='someone@example.com';
-- ============================================================================
