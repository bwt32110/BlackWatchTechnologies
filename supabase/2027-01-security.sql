-- ============================================================================
-- BlackWatch Technologies: access rules, student steps, consent, CV storage
-- Supabase → SQL Editor → New query → paste → Run. Run schema.sql before it.
-- Safe to run more than once. It deletes nothing.
--
-- Row level security decides WHICH rows a person may touch. It cannot decide
-- which COLUMNS, and the browser can call the database directly, so the checks
-- in the website alone are not enough. The guards below sit in the database.
-- ============================================================================

-- ── 1. Who is an admin ──────────────────────────────────────────────────────
-- The account itself is looked up, and its email must be confirmed.
create or replace function public.is_admin()
returns boolean language sql security definer stable
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users u
    join public.admin_emails a on lower(a.email) = lower(u.email)
    where u.id = auth.uid() and u.email_confirmed_at is not null
  );
$$;

-- True for the SQL editor, the service key and a confirmed admin.
-- Not "security definer": it has to see who is really asking.
create or replace function public.is_staff_call()
returns boolean language sql stable
set search_path = ''
as $$
  select current_user not in ('anon', 'authenticated') or public.is_admin();
$$;

-- Only web links. Stops "javascript:" links that would run when we click them.
create or replace function public.is_web_link(link text)
returns boolean language sql immutable
set search_path = ''
as $$
  select link is null or (length(link) <= 400 and link ~* '^https?://[^\s<>"'']+$');
$$;

-- ── 2. New columns for the student's steps ──────────────────────────────────
alter table public.internship_enrollments
  add column if not exists verified_at    timestamptz,
  add column if not exists project_title  text,
  add column if not exists project_brief  text,
  add column if not exists project_due    date,
  add column if not exists brief_sent_at  timestamptz,
  add column if not exists submitted_at   timestamptz,
  add column if not exists resume_path    text;

-- Students who were already past the first step count as checked by us.
update public.internship_enrollments
   set verified_at = created_at
 where verified_at is null and status in ('in_progress', 'submitted', 'approved', 'completed');

-- ── 3. Agreeing to the privacy policy and the terms ─────────────────────────
create table if not exists public.legal_consents (
  user_id     uuid not null references auth.users(id) on delete cascade,
  version     text not null check (version ~ '^\d{4}-\d{2}-\d{2}$'),
  accepted_at timestamptz not null default now(),
  primary key (user_id, version)
);
alter table public.legal_consents enable row level security;

drop policy if exists "consents_select_own_or_admin" on public.legal_consents;
create policy "consents_select_own_or_admin" on public.legal_consents
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "consents_insert_own" on public.legal_consents;
create policy "consents_insert_own" on public.legal_consents
  for insert to authenticated with check (user_id = auth.uid());
-- No update or delete: what a person agreed to, and when, stays as it was.
revoke all on public.legal_consents from anon, authenticated;
grant select on public.legal_consents to authenticated;
grant insert (user_id, version) on public.legal_consents to authenticated;

-- ── 4. Guards: what a person may write in their own row ─────────────────────
create or replace function public.guard_profile()
returns trigger language plpgsql set search_path = '' as $$
begin
  if public.is_staff_call() then return new; end if;
  if tg_op = 'INSERT' then
    new.role  := 'client';
    new.email := (auth.jwt() ->> 'email');
  else
    new.id := old.id; new.role := old.role; new.email := old.email; new.created_at := old.created_at;
  end if;
  new.full_name := left(btrim(new.full_name), 120);
  new.phone     := left(btrim(new.phone), 30);
  new.company   := left(btrim(new.company), 160);
  return new;
end $$;

create or replace function public.guard_project()
returns trigger language plpgsql set search_path = '' as $$
declare today int;
begin
  if public.is_staff_call() then return new; end if;
  if tg_op = 'INSERT' then
    new.id := gen_random_uuid(); new.created_at := now(); new.updated_at := now();
    new.quoted_price := null; new.admin_notes := null; new.client_rating := null; new.client_feedback := null;
    if new.status is distinct from 'demo_scheduled' then new.status := 'new'; end if;
    select count(*) into today from public.projects where user_id = auth.uid() and created_at > now() - interval '1 day';
    if today >= 10 then raise exception 'too many requests today' using errcode = 'P0001'; end if;
    if length(new.title) > 200 or length(new.description) > 5000 then raise exception 'text is too long' using errcode = '22001'; end if;
    return new;
  end if;
  -- After that a client may only rate work that is finished.
  if old.status <> 'delivered' then raise exception 'only finished work can be rated' using errcode = '42501'; end if;
  if new.client_rating is not null and new.client_rating not between 1 and 5 then raise exception 'rating is 1 to 5' using errcode = '22003'; end if;
  old.client_rating := new.client_rating; old.client_feedback := left(new.client_feedback, 2000);
  return old;
end $$;

create or replace function public.guard_enrollment()
returns trigger language plpgsql set search_path = '' as $$
declare today int;
begin
  if not (public.is_web_link(new.selection_post_url) and public.is_web_link(new.demo_video_post_url) and public.is_web_link(new.project_repo_url)) then
    raise exception 'links must start with https://' using errcode = '22023';
  end if;
  if public.is_staff_call() then return new; end if;

  if tg_op = 'INSERT' then
    new.id := gen_random_uuid(); new.created_at := now(); new.updated_at := now();
    new.status := 'enrolled'; new.verified_at := null;
    new.project_title := null; new.project_brief := null; new.project_due := null; new.brief_sent_at := null; new.submitted_at := null;
    new.certificate_code := null; new.lor_code := null; new.issued_at := null; new.admin_feedback := null;
    new.linkedin_experience_added := false; new.selection_post_url := null; new.demo_video_post_url := null; new.project_repo_url := null;
    if new.resume_path is not null and new.resume_path !~ ('^' || auth.uid()::text || '/[0-9a-f-]{36}\.pdf$') then
      raise exception 'not your file' using errcode = '42501';
    end if;
    select count(*) into today from public.internship_enrollments where user_id = auth.uid() and created_at > now() - interval '1 day';
    if today >= 5 then raise exception 'too many applications today' using errcode = 'P0001'; end if;
    if greatest(length(new.track_title), length(new.college), length(new.degree), length(new.resume_filename)) > 200 then raise exception 'text is too long' using errcode = '22001'; end if;
    return new;
  end if;

  -- A student writes only these four things, and only after we have checked them and sent a project.
  if old.verified_at is null then raise exception 'not verified yet' using errcode = '42501'; end if;
  if old.status not in ('enrolled', 'in_progress') then raise exception 'this is with us now' using errcode = '42501'; end if;
  old.linkedin_experience_added := coalesce(new.linkedin_experience_added, false);
  old.selection_post_url  := nullif(btrim(new.selection_post_url), '');
  old.demo_video_post_url := nullif(btrim(new.demo_video_post_url), '');
  old.project_repo_url    := nullif(btrim(new.project_repo_url), '');
  if new.status = 'submitted' then
    if not (old.linkedin_experience_added and old.selection_post_url is not null and old.demo_video_post_url is not null) then
      raise exception 'finish all three first' using errcode = '22023';
    end if;
    old.status := 'submitted'; old.submitted_at := now();
  else
    old.status := 'in_progress';
  end if;
  return old;
end $$;

-- "a_" so that the guard runs before the updated_at trigger.
drop trigger if exists a_guard_profile on public.profiles;
create trigger a_guard_profile before insert or update on public.profiles for each row execute function public.guard_profile();
drop trigger if exists a_guard_project on public.projects;
create trigger a_guard_project before insert or update on public.projects for each row execute function public.guard_project();
drop trigger if exists a_guard_enrollment on public.internship_enrollments;
create trigger a_guard_enrollment before insert or update on public.internship_enrollments for each row execute function public.guard_enrollment();

-- ── 5. Policies: signed-in people only, nobody deletes ──────────────────────
drop policy if exists "projects_update_own_new" on public.projects;
create policy "projects_update_own_new" on public.projects
  for update to authenticated using (user_id = auth.uid() and status = 'delivered') with check (user_id = auth.uid());

drop policy if exists "enrollments_update_own" on public.internship_enrollments;
create policy "enrollments_update_own" on public.internship_enrollments
  for update to authenticated using (user_id = auth.uid() and status in ('enrolled', 'in_progress')) with check (user_id = auth.uid());

revoke all on public.profiles, public.projects, public.internship_enrollments from anon;
revoke delete, truncate, references, trigger on public.profiles, public.projects, public.internship_enrollments from authenticated;
revoke all on public.admin_emails from anon, authenticated;

-- ── 6. A new account: name, role, and what was agreed to at sign-up ─────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profiles (id, full_name, email, phone, company, role)
  values (new.id, left(coalesce(m ->> 'full_name', m ->> 'name'), 120), new.email, left(m ->> 'phone', 30), left(m ->> 'company', 160),
          case when m ->> 'role' = 'student' then 'student' else 'client' end)
  on conflict (id) do nothing;
  if m ->> 'legal_version' ~ '^\d{4}-\d{2}-\d{2}$' then
    insert into public.legal_consents (user_id, version) values (new.id, m ->> 'legal_version') on conflict do nothing;
  end if;
  return new;
end $$;

-- ── 7. Checking a certificate ───────────────────────────────────────────────
create or replace function public.verify_credential(code text)
returns table (student_name text, track_title text, duration_weeks int, certificate_code text, lor_code text, issued_at timestamptz, status text)
language sql security definer stable set search_path = ''
as $$
  select coalesce(p.full_name, 'Student'), e.track_title, e.duration_weeks, e.certificate_code, e.lor_code, e.issued_at, e.status
  from public.internship_enrollments e
  left join public.profiles p on p.id = e.user_id
  where code ~ '^BW-(CERT|LOR)-\d{4}-[0-9A-Z]{4,12}$'
    and (e.certificate_code = code or e.lor_code = code)
    and e.status in ('approved', 'completed')
  limit 1;
$$;

-- ── 8. Who changed what (admin actions) ─────────────────────────────────────
create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid, table_name text not null, row_id uuid, before jsonb, after jsonb
);
alter table public.audit_log enable row level security;
revoke all on public.audit_log from anon, authenticated;
grant select on public.audit_log to authenticated;
drop policy if exists "audit_select_admin" on public.audit_log;
create policy "audit_select_admin" on public.audit_log for select to authenticated using (public.is_admin());

create or replace function public.write_audit()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is distinct from old.user_id then
    insert into public.audit_log (actor, table_name, row_id, before, after) values (auth.uid(), tg_table_name, old.id, to_jsonb(old), to_jsonb(new));
  end if;
  return null;
end $$;
drop trigger if exists z_audit on public.projects;
create trigger z_audit after update on public.projects for each row execute function public.write_audit();
drop trigger if exists z_audit on public.internship_enrollments;
create trigger z_audit after update on public.internship_enrollments for each row execute function public.write_audit();

-- ── 9. CV files: private, PDF only, 5 MB, one folder per student ────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "resumes_insert_own" on storage.objects;
create policy "resumes_insert_own" on storage.objects for insert to authenticated
  with check (bucket_id = 'resumes' and name ~ ('^' || auth.uid()::text || '/[0-9a-f-]{36}\.pdf$'));
drop policy if exists "resumes_select_own_or_admin" on storage.objects;
create policy "resumes_select_own_or_admin" on storage.objects for select to authenticated
  using (bucket_id = 'resumes' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
drop policy if exists "resumes_delete_own_or_admin" on storage.objects;
create policy "resumes_delete_own_or_admin" on storage.objects for delete to authenticated
  using (bucket_id = 'resumes' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ── 10. Nobody calls our inner functions from outside ───────────────────────
revoke execute on function public.handle_new_user(), public.write_audit(), public.guard_profile(), public.guard_project(), public.guard_enrollment() from public, anon, authenticated;
revoke execute on function public.is_admin(), public.is_staff_call(), public.is_web_link(text), public.verify_credential(text) from public;
grant execute on function public.is_admin(), public.is_staff_call(), public.is_web_link(text), public.verify_credential(text) to anon, authenticated, service_role;
