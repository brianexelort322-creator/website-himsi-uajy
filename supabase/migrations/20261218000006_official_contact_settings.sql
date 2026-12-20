-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 6: Kontak resmi organisasi & Facebook
-- Menambah satu set kontak resmi (email, WhatsApp, jam layanan) dan
-- tautan Facebook ke Pengaturan Situs. Kontak per divisi tidak lagi
-- dikelola lewat admin.
-- Aman dijalankan berulang kali.
-- =====================================================================

alter table public.site_settings
  add column if not exists official_email text not null default 'official.himsiuajy@gmail.com',
  add column if not exists whatsapp_number text not null default '+62 812-2700-4101',
  add column if not exists whatsapp_url text not null default 'https://wa.me/6281227004101',
  add column if not exists service_hours text not null default 'Senin–Jumat, 09.00–16.30 WIB',
  add column if not exists facebook_handle text not null default 'HIMSI UAJY',
  add column if not exists facebook_url text not null default 'https://facebook.com/himsi.uajy';
