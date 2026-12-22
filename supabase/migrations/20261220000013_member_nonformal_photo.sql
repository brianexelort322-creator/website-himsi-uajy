-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 13: Foto non-formal pengurus (opsional)
-- Kolom nullable agar data lama tetap aman (default null).
-- Aman dijalankan berulang kali.
-- =====================================================================

alter table public.members
  add column if not exists photo_nonformal_url text;
