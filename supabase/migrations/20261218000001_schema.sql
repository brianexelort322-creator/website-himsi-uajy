-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 1: Skema Tabel
-- Jalankan berurutan di Supabase SQL Editor atau lewat Supabase CLI.
-- =====================================================================

create extension if not exists pgcrypto;

-- Fungsi trigger: perbarui kolom updated_at otomatis.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 1. PROFILES (peran pengurus, terhubung ke auth.users)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null check (role in ('super_admin', 'kominfo', 'soshum', 'psdm', 'usda')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. SITE_SETTINGS (satu baris, id = 1)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  period_label text not null default '2026/2027',
  cabinet_name text not null default '',
  hero_title text not null default '',
  hero_subtitle text not null default '',
  hero_image_url text,
  logo_url text,
  favicon_url text,
  banner_url text,
  about_description text not null default '',
  vision_text text not null default '',
  mission_items text[] not null default '{}',
  philosophy_text text not null default '',
  instagram_handle text not null default '',
  instagram_url text not null default '#',
  youtube_channel text not null default '',
  youtube_url text not null default '#',
  short_link_label text not null default '',
  short_link_url text not null default '#',
  address text not null default '',
  maps_url text not null default '#',
  maps_embed_url text not null default '',
  aspirasi_form_url text not null default '#',
  submit_opportunity_form_url text not null default '#',
  partnership_email text not null default '',
  partnership_text text not null default '',
  show_oprec_banner boolean not null default false,
  oprec_title text not null default '',
  oprec_description text not null default '',
  oprec_deadline timestamptz,
  oprec_cta_label text not null default 'Daftar Sekarang',
  oprec_cta_url text not null default '#',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. DIVISION_CONTACTS (kontak resmi per divisi)
-- ---------------------------------------------------------------------
create table if not exists public.division_contacts (
  division text primary key check (division in ('PH', 'PSDM', 'SOSHUM', 'KOMINFO', 'USDA')),
  full_name text not null default '',
  email text not null default '',
  whatsapp text not null default '',
  whatsapp_url text not null default '#',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 4. ANNOUNCEMENTS (pengumuman)
-- ---------------------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  summary text not null default '',
  category text not null default 'Umum',
  action_label text,
  action_url text,
  pinned boolean not null default false,
  is_published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists announcements_published_idx
  on public.announcements (is_published, pinned desc, published_at desc);

-- ---------------------------------------------------------------------
-- 5. OPPORTUNITIES (peluang: lomba, magang, open recruitment)
-- Status (Buka/Urgensi/Kritis/Segera/Tutup) dihitung dari deadline, bukan disimpan.
-- ---------------------------------------------------------------------
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type text not null check (type in ('lomba', 'magang', 'open_recruitment')),
  organizer text not null default '',
  summary text not null default '',
  description text not null default '',
  deadline timestamptz not null,
  is_upcoming boolean not null default false,
  location text not null default '',
  fee text not null default '',
  benefits jsonb not null default '[]'::jsonb,
  registration_url text not null default '#',
  poster_url text,
  pinned boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint opportunities_benefits_is_array check (jsonb_typeof(benefits) = 'array')
);

create index if not exists opportunities_published_deadline_idx
  on public.opportunities (is_published, deadline);
create index if not exists opportunities_type_idx
  on public.opportunities (type);

-- ---------------------------------------------------------------------
-- 6. EVENTS (program kerja) + cabang lomba, linimasa, FAQ
-- ---------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text not null default '',
  category text not null check (category in ('Kompetisi', 'Akademik', 'Pengabdian', 'Internal')),
  summary text not null default '',
  description text not null default '',
  start_date date not null,
  end_date date,
  location text not null default '',
  audience text not null default '',
  poster_url text,
  guidebook_url text,
  registration_url text,
  album_url text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint events_date_range check (end_date is null or end_date >= start_date)
);

create index if not exists events_published_featured_idx
  on public.events (is_published, is_featured, start_date);

create table if not exists public.event_branches (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  name text not null,
  audience text not null default '',
  fee text not null default '',
  prize text not null default '',
  summary text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (event_id, name)
);

create table if not exists public.event_timeline (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  step_label text not null default '',
  title text not null,
  date_range text not null default '',
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (event_id, sort_order)
);

create table if not exists public.event_faqs (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (event_id, sort_order)
);

-- ---------------------------------------------------------------------
-- 7. NEWS (berita) & GALLERIES (album dokumentasi eksternal)
-- ---------------------------------------------------------------------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Kegiatan' check (category in ('Kegiatan', 'Prestasi', 'Akademik', 'Rilis Pers')),
  excerpt text not null default '',
  body text not null default '',
  cover_url text,
  album_url text,
  author text not null default '',
  is_published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists news_published_idx
  on public.news (is_published, published_at desc);

create table if not exists public.galleries (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  description text not null default '',
  platform text not null default 'Google Drive' check (platform in ('Google Drive', 'YouTube')),
  external_url text not null,
  cover_url text,
  event_date date,
  photo_count text not null default '',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 8. MEMBERS (pengurus per divisi)
-- ---------------------------------------------------------------------
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text not null default '',
  division text not null check (division in ('PH', 'PSDM', 'SOSHUM', 'KOMINFO', 'USDA')),
  batch text not null default '',
  photo_url text,
  instagram_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (name, division)
);

create index if not exists members_active_division_idx
  on public.members (is_active, division, sort_order);

-- ---------------------------------------------------------------------
-- 9. MERCHANDISE (katalog sederhana, tanpa checkout)
-- Sakelar PO: po_open (buka) dan po_coming_soon (Segera).
-- ---------------------------------------------------------------------
create table if not exists public.merchandise (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null default '',
  price integer not null default 0 check (price >= 0),
  sizes jsonb not null default '[]'::jsonb,
  size_guide text not null default '',
  po_open boolean not null default false,
  po_coming_soon boolean not null default false,
  order_url text not null default '#',
  image_url text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint merchandise_po_not_both check (not (po_open and po_coming_soon)),
  constraint merchandise_sizes_is_array check (jsonb_typeof(sizes) = 'array')
);

-- ---------------------------------------------------------------------
-- 10. EXAM_SCHEDULES (jadwal UTS/UAS)
-- ---------------------------------------------------------------------
create table if not exists public.exam_schedules (
  id uuid primary key default gen_random_uuid(),
  exam_type text not null check (exam_type in ('UTS', 'UAS')),
  course_code text not null default '',
  course_name text not null,
  class_name text not null default '',
  day text not null check (day in ('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu')),
  exam_date date not null,
  start_time time not null,
  end_time time not null,
  room text not null default '',
  npm_start integer not null check (npm_start > 0),
  npm_end integer not null,
  lecturer text not null default '',
  semester text not null default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exam_npm_range check (npm_end >= npm_start),
  constraint exam_time_range check (end_time > start_time),
  unique (exam_type, course_code, class_name, exam_date, start_time)
);

create index if not exists exam_schedules_filter_idx
  on public.exam_schedules (is_published, exam_type, day, exam_date);

-- ---------------------------------------------------------------------
-- 11. IMPORTANT_LINKS (tautan penting prodi di halaman Akademik)
-- ---------------------------------------------------------------------
create table if not exists public.important_links (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  description text not null default '',
  url text not null,
  category text not null default 'Tautan',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Trigger updated_at untuk semua tabel yang memilikinya
-- ---------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array[
    'profiles', 'site_settings', 'division_contacts', 'announcements',
    'opportunities', 'events', 'news', 'galleries', 'members',
    'merchandise', 'exam_schedules', 'important_links'
  ]
  loop
    execute format('drop trigger if exists %I_set_updated_at on public.%I', t, t);
    execute format(
      'create trigger %I_set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      t, t
    );
  end loop;
end;
$$;
