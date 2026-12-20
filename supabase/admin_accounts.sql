-- =====================================================================
-- HIMSI UAJY 2026/2027 — Daftarkan 2 akun admin sebagai Super Admin
--
-- File ini TIDAK berisi kata sandi. Buat akun lebih dulu lewat cara
-- resmi Supabase: Dashboard -> Authentication -> Users -> Add user
-- (isi email + kata sandi, centang "Auto Confirm User").
--
-- Lalu jalankan file ini di SQL Editor Supabase (setelah migrasi 1–12).
-- Aman dijalankan berulang kali. Hanya mendaftarkan peran di profiles
-- untuk email yang sudah ada di auth.users.
-- =====================================================================

with admins(email, full_name) as (
  values
    ('official.himsiuajy@gmail.com', 'HIMSI UAJY'),
    ('brianexelort322@gmail.com', 'Jeremy Brian Loodwiyk Tasiam')
)
insert into public.profiles (id, full_name, role)
select u.id, a.full_name, 'super_admin'
from admins a
join auth.users u on lower(u.email) = lower(a.email)
on conflict (id) do update
set full_name = excluded.full_name,
    role = excluded.role,
    updated_at = now();

-- Cek akun yang belum dibuat di Authentication -> Users.
-- Bila ada baris hasil di bawah, buat dulu akunnya di dashboard.
select a.email as akun_belum_dibuat
from (
  values
    ('official.himsiuajy@gmail.com'),
    ('brianexelort322@gmail.com')
) as a(email)
where not exists (
  select 1 from auth.users u where lower(u.email) = lower(a.email)
);
