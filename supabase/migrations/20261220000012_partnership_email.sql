-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 12: Email kemitraan
-- Menyamakan email kemitraan (dan email Divisi SOSHUM) dengan email
-- resmi organisasi, official.himsiuajy@gmail.com.
-- Hanya memperbarui baris yang masih memakai nilai lama/kosong agar
-- perubahan manual lewat panel admin tidak tertimpa.
-- Aman dijalankan berulang kali.
-- =====================================================================

update public.site_settings
set partnership_email = 'official.himsiuajy@gmail.com'
where partnership_email is null
   or partnership_email = ''
   or partnership_email = 'soshum.himsi@uajy.ac.id';

update public.division_contacts
set email = 'official.himsiuajy@gmail.com'
where division = 'SOSHUM'
  and (email is null
   or email = ''
   or email = 'soshum.himsi@uajy.ac.id');
