# Supabase — HIMSI UAJY 2026/2027

## Isi folder

| File | Fungsi |
| --- | --- |
| `migrations/20261218000001_schema.sql` | Tabel, constraint, index, trigger `updated_at` |
| `migrations/20261218000002_rls.sql` | Fungsi peran, RLS semua tabel, view publik, hak akses |
| `migrations/20261218000003_storage_media.sql` | Bucket publik `media` dan policy-nya |
| `migrations/20261218000004_settings_content.sql` | Kolom pengantar, visi, misi, dan filosofi di `site_settings` |
| `migrations/20261218000005_storage_role_policies.sql` | Policy unggah/hapus Storage berdasarkan peran pengurus |
| `migrations/20261218000006_official_contact_settings.sql` | Kolom kontak resmi, jam layanan, dan Facebook di `site_settings` |
| `migrations/20261220000007_division_names.sql` | Nama resmi empat divisi pada `division_contacts` |
| `migrations/20261220000008_official_members.sql` | Daftar 32 pengurus resmi 2026/2027 pada `members` |
| `migrations/20261220000009_program_kerja_channels.sql` | Program kerja resmi 2026/2027 (`date_label`, `note`), penutupan OPREC panitia, dan kanal YouTube resmi |
| `migrations/20261220000010_member_photos.sql` | Foto resmi pengurus (`photo_url`) dari `/images/pengurus/` |
| `migrations/20261220000011_official_email.sql` | Email resmi organisasi (`official.himsiuajy@gmail.com`) |
| `migrations/20261220000012_partnership_email.sql` | Email kemitraan & email Divisi SOSHUM ke email resmi |
| `migrations/20261220000013_member_nonformal_photo.sql` | Kolom foto non-formal pengurus (`photo_nonformal_url`) |
| `migrations/20261222000014_news_featured.sql` | Kolom artikel utama berita (`is_featured`) |
| `seed.sql` | Data contoh awal (aman dijalankan ulang) |
| `admin_accounts.sql` | Daftarkan 2 akun Super Admin ke `profiles` (tanpa kata sandi; buat user dulu di Dashboard) |

## Urutan pemasangan

1. Buka **SQL Editor** di dasbor Supabase proyek Anda.
2. Jalankan file sesuai urutan: `20261218000001_schema.sql`, lalu `20261218000002_rls.sql`, lalu `20261218000003_storage_media.sql`, lalu `20261218000004_settings_content.sql`, lalu `20261218000005_storage_role_policies.sql`, lalu `20261218000006_official_contact_settings.sql`, lalu `20261220000007_division_names.sql`, lalu `20261220000008_official_members.sql`, lalu `20261220000009_program_kerja_channels.sql`, lalu `20261220000010_member_photos.sql`, lalu `20261220000011_official_email.sql`, lalu `20261220000012_partnership_email.sql`, lalu `20261220000013_member_nonformal_photo.sql`, lalu `20261222000014_news_featured.sql`.
   (Bila proyek sudah pernah dipasang sebelumnya, jalankan saja migrasi yang belum pernah dijalankan, sesuai nomor urutnya.)
3. Jalankan `seed.sql` (opsional, untuk data contoh).
4. Di **Authentication → Users**, klik **Add user** dan buat akun pengurus dengan email + kata sandi (centang *Auto Confirm User*). Buat 2 akun admin: `official.himsiuajy@gmail.com` dan `brianexelort322@gmail.com`, dengan kata sandi masing-masing minimal 6 karakter. Kata sandi tidak disimpan di file repo.
5. Daftarkan peran pengurus di tabel `profiles`: untuk 2 akun admin tadi jalankan `admin_accounts.sql` di SQL Editor. Untuk akun lain, pakai contoh berikut:

```sql
insert into public.profiles (id, full_name, role)
select id, 'Nama Pengurus', 'super_admin'
from auth.users
where email = 'email-pengurus@contoh.com'
on conflict (id) do update set full_name = excluded.full_name, role = excluded.role;
```

Peran yang tersedia: `super_admin`, `kominfo`, `soshum`, `psdm`, `usda`.
6. Di **Authentication → Settings**, matikan **Allow new users to sign up** agar tidak ada pendaftaran publik.
7. Cek **Storage**: bucket `media` sudah publik untuk baca, terbatas 3 MB per file, dan hanya menerima `webp`, `png`, `jpeg`, `ico`.

## Hak akses per peran (ringkasan)

| Modul / Tabel | super_admin (PH) | kominfo | soshum | psdm | usda |
| --- | --- | --- | --- | --- | --- |
| `profiles` | kelola | baca sendiri | baca sendiri | baca sendiri | baca sendiri |
| `site_settings`, `division_contacts` | tulis | tulis | – | – | – |
| `announcements` | tulis | tulis | tulis | – | – |
| `opportunities` | tulis | – | tulis | tulis | – |
| `events`, `event_branches`, `event_timeline`, `event_faqs` | tulis | – | tulis | tulis | – |
| `news`, `galleries` | tulis | tulis | – | – | – |
| `members` | tulis | – | – | tulis | – |
| `merchandise` | tulis | – | – | – | tulis |
| `exam_schedules`, `important_links` | tulis | tulis | – | tulis | – |

Publik (tanpa login) hanya bisa membaca data yang tayang/aktif lewat view `opportunities_public`, `events_public`, `merchandise_public`, atau tabel dengan `is_published = true` / `is_active = true`. Status peluang dan arsip dihitung otomatis dari kolom `deadline`.
