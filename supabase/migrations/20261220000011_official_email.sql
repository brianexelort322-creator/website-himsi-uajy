-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 11: Email resmi organisasi
-- Mengganti email resmi bawaan menjadi official.himsiuajy@gmail.com.
-- Hanya memperbarui baris yang masih memakai nilai lama/kosong agar
-- perubahan manual lewat panel admin tidak tertimpa.
-- Aman dijalankan berulang kali.
-- =====================================================================

update public.site_settings
set official_email = 'official.himsiuajy@gmail.com'
where official_email is null
   or official_email = ''
   or official_email = 'himsi.uajy@uajy.ac.id';
