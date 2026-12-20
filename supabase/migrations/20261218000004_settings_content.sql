-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 4: Konten halaman Tentang di Pengaturan Situs
-- Menambah kolom pengantar, visi, misi (daftar per baris), dan filosofi
-- yang dapat diedit lewat panel admin (Pengaturan Situs).
-- Aman dijalankan berulang kali.
-- =====================================================================

alter table public.site_settings
  add column if not exists about_description text not null default '',
  add column if not exists vision_text text not null default '',
  add column if not exists mission_items text[] not null default '{}',
  add column if not exists philosophy_text text not null default '';
