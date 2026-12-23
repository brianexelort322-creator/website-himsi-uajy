# Website HIMSI UAJY 2026/2027

Website resmi Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta periode 2026/2027. Berisi 7 halaman publik dan panel admin dengan 9 modul.

## Teknologi

- Next.js 16 (App Router) + React 19 + TypeScript strict
- Tailwind CSS v4 + Lucide
- Zod (validasi formulir di klien dan server)
- Supabase (database Postgres, Auth email + kata sandi, Storage bucket `media`)
- Vercel Hobby (hosting)

## Halaman publik

`/` · `/tentang` · `/program-kerja` (+ `/[slug]`) · `/peluang` (+ `/[slug]`) · `/akademik` · `/berita` (+ `/[slug]`) · `/kontak`

Halaman publik memakai ISR 5 menit. Cache juga dibatalkan segera setelah admin menyimpan atau menghapus data.

## Panel admin

Masuk lewat `/admin/login`. Tidak ada pendaftaran publik. Modul yang tersedia:

| Modul | Alamat |
| --- | --- |
| Ringkasan | `/admin` |
| Pengumuman | `/admin/pengumuman` |
| Peluang | `/admin/peluang` |
| Program Kerja | `/admin/program-kerja` |
| Berita & Galeri | `/admin/berita` |
| Pengurus | `/admin/pengurus` |
| Merchandise | `/admin/merchandise` |
| Jadwal Ujian & Impor CSV | `/admin/jadwal-ujian` |
| Pengaturan Situs | `/admin/pengaturan` |

Hak akses per peran diatur di `lib/roles.ts` (Super Admin/PH, KOMINFO, SOSHUM, PSDM, USDA).

## 1. Siapkan Supabase

Ikuti panduan lengkap di [`supabase/README.md`](supabase/README.md). Ringkasnya:

1. Buat proyek di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, jalankan file sesuai urutan (satu per satu, klik **Run**):
   - `supabase/migrations/20261218000001_schema.sql` — tabel, constraint, index, trigger
   - `supabase/migrations/20261218000002_rls.sql` — RLS semua tabel, view publik, hak akses
   - `supabase/migrations/20261218000003_storage_media.sql` — bucket `media`
   - `supabase/migrations/20261218000004_settings_content.sql` — kolom konten Tentang
   - `supabase/migrations/20261218000005_storage_role_policies.sql` — policy Storage per peran
   - `supabase/migrations/20261218000006_official_contact_settings.sql` — kontak resmi & YouTube
   - `supabase/migrations/20261220000007_division_names.sql` — nama resmi divisi
   - `supabase/migrations/20261220000008_official_members.sql` — 32 pengurus resmi
   - `supabase/migrations/20261220000009_program_kerja_channels.sql` — program kerja resmi & kanal
   - `supabase/migrations/20261220000010_member_photos.sql` — foto pengurus dari `/images/pengurus/`
   - `supabase/migrations/20261220000011_official_email.sql` — email resmi organisasi
   - `supabase/migrations/20261220000012_partnership_email.sql` — email kemitraan & Divisi SOSHUM
   - `supabase/migrations/20261220000013_member_nonformal_photo.sql` — kolom foto non-formal pengurus
   - `supabase/migrations/20261222000014_news_featured.sql` — kolom artikel utama (`is_featured`) berita
   - `supabase/seed.sql` (opsional, data contoh; aman dijalankan ulang)

   Semua migrasi aman dijalankan ulang. Bila muncul error karena objek sudah ada, lewati file yang gagal lalu lanjut ke file berikutnya. Setelah selesai, cek di **Table Editor** bahwa tabel `members` berisi 32 baris dengan `photo_url` terisi.
3. Di **Authentication → Users → Add user**, buat akun pengurus dengan email + kata sandi dan centang *Auto Confirm User*. (Kata sandi tidak disimpan di file repo.)
4. Daftarkan peran di tabel `profiles`. Untuk 2 akun Super Admin resmi (`official.himsiuajy@gmail.com` dan `brianexelort322@gmail.com`), jalankan `supabase/admin_accounts.sql` di SQL Editor. Untuk akun lain, pakai contoh berikut:

   ```sql
   insert into public.profiles (id, full_name, role)
   select id, 'Nama Pengurus', 'super_admin'
   from auth.users
   where email = 'email-pengurus@contoh.com'
   on conflict (id) do update set full_name = excluded.full_name, role = excluded.role;
   ```

5. Di **Authentication → Settings**, matikan **Allow new users to sign up**.
6. Ambil kunci di **Project Settings → API**: URL proyek, `anon` key, dan `service_role` key.

## 2. Jalankan di komputer

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
cp .env.example .env.local
# isi nilai di .env.local
npm run dev
```

Buka `http://127.0.0.1:3000`.

Isi `.env.local`:

| Variabel | Keterangan |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Kunci `anon` publik |
| `SUPABASE_SERVICE_ROLE_KEY` | Kunci rahasia server. Jangan beri prefix `NEXT_PUBLIC_`, jangan di-commit |
| `HEALTH_CHECK_SECRET` | String acak untuk mengamankan `/api/health` (opsional saat lokal). Buat dengan `openssl rand -hex 32` |

Tanpa `.env.local`, halaman publik memakai data contoh dan semua halaman admin dialihkan ke `/admin/login`.

Perintah lain:

```bash
npm run typecheck   # cek tipe TypeScript
npm run build       # build produksi
npm run start       # jalankan hasil build
```

## 3. Deploy ke Vercel

1. Repositori GitHub: `https://github.com/brianexelort322-creator/website-himsi-uajy` (branch `main`).
2. Di [vercel.com](https://vercel.com), pilih **Add New → Project**, lalu impor repositori tersebut. Framework terdeteksi otomatis sebagai Next.js; biarkan Build Command, Output Directory, dan Install Command sesuai bawaan.
3. Di bagian **Environment Variables**, isi variabel berikut untuk **Production**, **Preview**, dan **Development**:

   | Variabel | Nilai | Rahasia? |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL Supabase (`https://xxxx.supabase.co`) | Tidak |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Kunci `anon` / publishable Supabase | Tidak |
   | `SUPABASE_SERVICE_ROLE_KEY` | Kunci `service_role` Supabase. **Tanpa awalan `NEXT_PUBLIC_`** | Ya, hanya server |
   | `HEALTH_CHECK_SECRET` | String acak, mis. hasil `openssl rand -hex 32` | Ya |

   Jangan pernah menaruh `SUPABASE_SERVICE_ROLE_KEY` dengan nama berawalan `NEXT_PUBLIC_`, dan jangan commit `.env.local`. Ambil kunci di Supabase **Project Settings → API Keys**.
4. Klik **Deploy**. Tunggu sampai selesai, lalu buka domain yang diberikan (mis. `https://himsiuajy.vercel.app`).
5. Di Supabase **Authentication → URL Configuration**, isi **Site URL** dengan domain Vercel tadi dan tambahkan `https://domain-anda/**` di **Redirect URLs**.
6. Uji di domain produksi: buka `/admin/login`, login, tambah data, unggah gambar, impor CSV, lalu buka halaman publik dan pastikan data berubah.
7. Setiap push ke branch `main` akan otomatis di-deploy ulang oleh Vercel. Tidak ada file rahasia yang ikut terkirim karena `.env*`, foto sumber, dan folder referensi sudah masuk `.gitignore`.

## 4. Keep-alive Supabase (GitHub Actions)

Workflow `.github/workflows/keep-alive.yml` memanggil `GET /api/health` setiap 2 hari agar proyek Supabase gratis tidak dihentikan karena tidak aktif. Endpoint itu mengecek koneksi ke tabel `site_settings`.

Di repositori GitHub, buka **Settings → Secrets and variables → Actions → New repository secret**, lalu isi:

| Nama secret | Nilai |
| --- | --- |
| `HEALTH_CHECK_URL` | `https://domain-anda.vercel.app/api/health` |
| `HEALTH_CHECK_SECRET` | Sama persis dengan `HEALTH_CHECK_SECRET` di Vercel |

Uji manual lewat tab **Actions → Keep-alive Supabase → Run workflow**.

`/api/health` membalas JSON berisi `status`, `database`, dan `checkedAt`:

- `200` `{ "status": "ok", "database": "ok", ... }` bila database bisa diakses
- `200` `{ "status": "ok", "database": "not_configured", ... }` bila env Supabase belum diisi (hanya lokal)
- `503` bila database bermasalah
- `401` bila secret salah atau tidak dikirim (hanya saat `HEALTH_CHECK_SECRET` diisi)

Contoh cek dari komputer:

```bash
curl -H "x-health-secret: ISI_SECRET" https://domain-anda.vercel.app/api/health
```

## Catatan operasional

- **Gambar**: unggah lewat panel admin. Gambar dikompres ke WebP di browser sebelum dikirim (bucket `media` menerima `webp`, `png`, `jpeg`, `ico`, maksimal 3 MB).
- **Impor CSV jadwal ujian**: buka `/admin/jadwal-ujian`, unduh template, lalu unggah atau tempel CSV. Header wajib: `exam_type, course_name, exam_date, start_time, end_time, npm_start, npm_end`. Maksimal 500 baris per impor. Baris yang tidak valid tidak diimpor dan ditandai di pratinjau.
- **Formulir**: situs tidak menyimpan data pendaftaran atau aspirasi. Semua tombol daftar/aspirasi diarahkan ke Google Form atau WhatsApp yang diatur di **Pengaturan Situs**.
- **Kontak divisi**: hanya bisa diubah, tidak bisa ditambah atau dihapus dari panel.
- **Konten Tentang**: pengantar, visi, misi (satu baris per misi), dan filosofi kabinet diubah di **Pengaturan Situs → Konten Halaman Tentang**.
- **Logo & identitas**: logo HIMSI bawaan ada di `public/images/logo-himsi.png` dan logo UAJY di `public/images/logo-uajy.png`. Logo HIMSI bisa diganti lewat **Pengaturan Situs → Logo situs**. Ganti file di `public/images/` untuk mengubah logo UAJY, foto cadangan, atau favicon.

## Struktur folder

```
app/(public)/        Halaman publik
app/admin/(panel)/   Halaman panel admin per modul
app/api/health/      Endpoint keep-alive
components/public/   Komponen halaman publik
components/admin/    Komponen panel admin (CrudManager, ExamImport, SettingsForm, ImageUploader)
components/ui/       Komponen UI dasar
lib/                 Query, cache, skema Zod, aksi admin, util
supabase/            Migrasi SQL, seed, panduan Supabase
```
