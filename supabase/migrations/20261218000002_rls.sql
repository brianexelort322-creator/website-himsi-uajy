-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 2: Fungsi peran, RLS, view publik, hak akses
-- Prinsip: anon hanya SELECT data tayang/aktif; mutasi hanya user login
-- sesuai peran di tabel public.profiles.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Fungsi bantu peran (security definer agar tidak memicu rekursi RLS)
-- ---------------------------------------------------------------------
create or replace function public.current_admin_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select p.role from public.profiles p where p.id = auth.uid()
$$;

create or replace function public.has_role(allowed text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = any(allowed)
  )
$$;

revoke all on function public.current_admin_role() from public;
revoke all on function public.has_role(text[]) from public;
grant execute on function public.current_admin_role() to authenticated;
grant execute on function public.has_role(text[]) to authenticated;

-- ---------------------------------------------------------------------
-- Aktifkan RLS di semua tabel
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.division_contacts enable row level security;
alter table public.announcements enable row level security;
alter table public.opportunities enable row level security;
alter table public.events enable row level security;
alter table public.event_branches enable row level security;
alter table public.event_timeline enable row level security;
alter table public.event_faqs enable row level security;
alter table public.news enable row level security;
alter table public.galleries enable row level security;
alter table public.members enable row level security;
alter table public.merchandise enable row level security;
alter table public.exam_schedules enable row level security;
alter table public.important_links enable row level security;

-- ---------------------------------------------------------------------
-- PROFILES: pengguna hanya baca barisnya sendiri; kelola oleh super_admin
-- ---------------------------------------------------------------------
create policy "profiles_select_self_or_super_admin"
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(array['super_admin']));

create policy "profiles_manage_super_admin"
  on public.profiles for all to authenticated
  using (public.has_role(array['super_admin']))
  with check (public.has_role(array['super_admin']));

-- ---------------------------------------------------------------------
-- SITE_SETTINGS: baca publik; tulis super_admin & kominfo
-- ---------------------------------------------------------------------
create policy "site_settings_public_read"
  on public.site_settings for select to anon, authenticated
  using (true);

create policy "site_settings_admin_write"
  on public.site_settings for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo']))
  with check (public.has_role(array['super_admin', 'kominfo']));

-- ---------------------------------------------------------------------
-- DIVISION_CONTACTS: baca publik; tulis super_admin & kominfo
-- ---------------------------------------------------------------------
create policy "division_contacts_public_read"
  on public.division_contacts for select to anon, authenticated
  using (true);

create policy "division_contacts_admin_write"
  on public.division_contacts for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo']))
  with check (public.has_role(array['super_admin', 'kominfo']));

-- ---------------------------------------------------------------------
-- ANNOUNCEMENTS: publik hanya yang tayang; tulis super_admin, kominfo, soshum
-- ---------------------------------------------------------------------
create policy "announcements_public_read_published"
  on public.announcements for select to anon, authenticated
  using (is_published = true);

create policy "announcements_admin_write"
  on public.announcements for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo', 'soshum']))
  with check (public.has_role(array['super_admin', 'kominfo', 'soshum']));

-- ---------------------------------------------------------------------
-- OPPORTUNITIES: publik hanya yang tayang; tulis super_admin, soshum, psdm
-- ---------------------------------------------------------------------
create policy "opportunities_public_read_published"
  on public.opportunities for select to anon, authenticated
  using (is_published = true);

create policy "opportunities_admin_write"
  on public.opportunities for all to authenticated
  using (public.has_role(array['super_admin', 'soshum', 'psdm']))
  with check (public.has_role(array['super_admin', 'soshum', 'psdm']));

-- ---------------------------------------------------------------------
-- EVENTS: publik hanya yang tayang; tulis super_admin, soshum, psdm
-- ---------------------------------------------------------------------
create policy "events_public_read_published"
  on public.events for select to anon, authenticated
  using (is_published = true);

create policy "events_admin_write"
  on public.events for all to authenticated
  using (public.has_role(array['super_admin', 'soshum', 'psdm']))
  with check (public.has_role(array['super_admin', 'soshum', 'psdm']));

-- ---------------------------------------------------------------------
-- Tabel anak event: publik baca bila event induk tayang
-- ---------------------------------------------------------------------
create policy "event_branches_public_read"
  on public.event_branches for select to anon, authenticated
  using (exists (
    select 1 from public.events e
    where e.id = event_branches.event_id and e.is_published = true
  ));

create policy "event_branches_admin_write"
  on public.event_branches for all to authenticated
  using (public.has_role(array['super_admin', 'soshum', 'psdm']))
  with check (public.has_role(array['super_admin', 'soshum', 'psdm']));

create policy "event_timeline_public_read"
  on public.event_timeline for select to anon, authenticated
  using (exists (
    select 1 from public.events e
    where e.id = event_timeline.event_id and e.is_published = true
  ));

create policy "event_timeline_admin_write"
  on public.event_timeline for all to authenticated
  using (public.has_role(array['super_admin', 'soshum', 'psdm']))
  with check (public.has_role(array['super_admin', 'soshum', 'psdm']));

create policy "event_faqs_public_read"
  on public.event_faqs for select to anon, authenticated
  using (exists (
    select 1 from public.events e
    where e.id = event_faqs.event_id and e.is_published = true
  ));

create policy "event_faqs_admin_write"
  on public.event_faqs for all to authenticated
  using (public.has_role(array['super_admin', 'soshum', 'psdm']))
  with check (public.has_role(array['super_admin', 'soshum', 'psdm']));

-- ---------------------------------------------------------------------
-- NEWS: publik hanya yang tayang; tulis super_admin & kominfo
-- ---------------------------------------------------------------------
create policy "news_public_read_published"
  on public.news for select to anon, authenticated
  using (is_published = true);

create policy "news_admin_write"
  on public.news for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo']))
  with check (public.has_role(array['super_admin', 'kominfo']));

-- ---------------------------------------------------------------------
-- GALLERIES: publik hanya yang tayang; tulis super_admin & kominfo
-- ---------------------------------------------------------------------
create policy "galleries_public_read_published"
  on public.galleries for select to anon, authenticated
  using (is_published = true);

create policy "galleries_admin_write"
  on public.galleries for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo']))
  with check (public.has_role(array['super_admin', 'kominfo']));

-- ---------------------------------------------------------------------
-- MEMBERS: publik hanya yang aktif; tulis super_admin & psdm
-- ---------------------------------------------------------------------
create policy "members_public_read_active"
  on public.members for select to anon, authenticated
  using (is_active = true);

create policy "members_admin_write"
  on public.members for all to authenticated
  using (public.has_role(array['super_admin', 'psdm']))
  with check (public.has_role(array['super_admin', 'psdm']));

-- ---------------------------------------------------------------------
-- MERCHANDISE: publik hanya yang tayang; tulis super_admin & usda
-- ---------------------------------------------------------------------
create policy "merchandise_public_read_published"
  on public.merchandise for select to anon, authenticated
  using (is_published = true);

create policy "merchandise_admin_write"
  on public.merchandise for all to authenticated
  using (public.has_role(array['super_admin', 'usda']))
  with check (public.has_role(array['super_admin', 'usda']));

-- ---------------------------------------------------------------------
-- EXAM_SCHEDULES: publik hanya yang tayang; tulis super_admin, kominfo, psdm
-- ---------------------------------------------------------------------
create policy "exam_schedules_public_read_published"
  on public.exam_schedules for select to anon, authenticated
  using (is_published = true);

create policy "exam_schedules_admin_write"
  on public.exam_schedules for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo', 'psdm']))
  with check (public.has_role(array['super_admin', 'kominfo', 'psdm']));

-- ---------------------------------------------------------------------
-- IMPORTANT_LINKS: publik hanya yang tayang; tulis super_admin, kominfo, psdm
-- ---------------------------------------------------------------------
create policy "important_links_public_read_published"
  on public.important_links for select to anon, authenticated
  using (is_published = true);

create policy "important_links_admin_write"
  on public.important_links for all to authenticated
  using (public.has_role(array['super_admin', 'kominfo', 'psdm']))
  with check (public.has_role(array['super_admin', 'kominfo', 'psdm']));

-- ---------------------------------------------------------------------
-- VIEW PUBLIK (status dihitung otomatis)
-- security_invoker = true agar RLS tabel dasar tetap berlaku untuk anon.
-- ---------------------------------------------------------------------
create or replace view public.opportunities_public
with (security_invoker = true) as
select
  o.*,
  case
    when o.deadline <= now() then 'tutup'
    when o.is_upcoming then 'segera'
    when o.deadline <= now() + interval '24 hours' then 'kritis'
    when o.deadline <= now() + interval '7 days' then 'urgensi'
    else 'buka'
  end as computed_status,
  (o.deadline <= now()) as is_archived
from public.opportunities o
where o.is_published = true;

create or replace view public.events_public
with (security_invoker = true) as
select
  e.*,
  case
    when current_date < e.start_date then 'Akan Datang'
    when current_date <= coalesce(e.end_date, e.start_date) then 'Berlangsung'
    else 'Selesai'
  end as computed_status
from public.events e
where e.is_published = true;

create or replace view public.merchandise_public
with (security_invoker = true) as
select
  m.*,
  case
    when m.po_open then 'Open PO'
    when m.po_coming_soon then 'Segera'
    else 'Tutup'
  end as computed_status
from public.merchandise m
where m.is_published = true;

-- ---------------------------------------------------------------------
-- Hak akses tabel
-- ---------------------------------------------------------------------
revoke all on public.profiles from anon;
grant select, insert, update, delete on public.profiles to authenticated;

grant select on
  public.site_settings,
  public.division_contacts,
  public.announcements,
  public.opportunities,
  public.events,
  public.event_branches,
  public.event_timeline,
  public.event_faqs,
  public.news,
  public.galleries,
  public.members,
  public.merchandise,
  public.exam_schedules,
  public.important_links
to anon;

grant select, insert, update, delete on
  public.site_settings,
  public.division_contacts,
  public.announcements,
  public.opportunities,
  public.events,
  public.event_branches,
  public.event_timeline,
  public.event_faqs,
  public.news,
  public.galleries,
  public.members,
  public.merchandise,
  public.exam_schedules,
  public.important_links
to authenticated;

grant select on
  public.opportunities_public,
  public.events_public,
  public.merchandise_public
to anon, authenticated;
