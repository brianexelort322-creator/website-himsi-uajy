-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 14: Penanda artikel utama berita
-- Kolom opsional agar data lama tetap aman (default false).
-- Aman dijalankan berulang kali.
-- =====================================================================

alter table public.news
  add column if not exists is_featured boolean not null default false;
