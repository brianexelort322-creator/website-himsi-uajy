# CONTEXT.md — Log Handoff Website HIMSI UAJY

Dokumen ini adalah ringkasan kondisi proyek untuk sesi AI agent berikutnya.
Perbarui file ini setiap selesai satu rangkaian perubahan besar.

Terakhir diperbarui: 21 Desember 2026 (setelah commit metadata SEO/Open Graph).

## 1. Ringkasan Proyek & Tech Stack

- **Nama:** Website HIMSI UAJY 2026/2027 (Himpunan Mahasiswa Sistem Informasi, Universitas Atma Jaya Yogyakarta).
- **Framework:** Next.js 16.5.3 (App Router, Turbopack) + React 19 + TypeScript strict.
- **UI:** Tailwind CSS v4, Lucide, GSAP 3.15 (`ScrollTrigger`), Motion 15 (`motion/react`), Lenis 1.3 (smooth scroll halaman publik).
- **Validasi:** Zod 4 (form admin di klien dan server).
- **Database & Auth:** Supabase (Postgres, Auth email + kata sandi, Storage bucket publik `media`). Halaman publik memakai ISR 300 detik dan cache tag; fallback ke data contoh lokal bila env Supabase kosong.
- **Hosting:** Vercel (auto deploy dari branch `main`). Remote: `https://github.com/brianexelort322-creator/website-himsi-uajy.git`.
- **Panduan desain:** `DESIGN.md` (arah desain, token warna maroon/gold, aturan gerak, pustaka gerak) dan `README.md` (setup Supabase, env, deploy).
- **Aturan Next.js 16:** baca panduan di `node_modules/next/dist/docs/` sebelum menulis kode baru. `error.tsx` memakai prop `retry`; gambar memakai `preload` + `fetchPriority`.
- **Lingkungan kerja:** Windows, terminal Git Bash. Jalankan perintah npm sebagai `npm.cmd run <script>`.

## 2. Aturan Wajib / Batasan

- **Jangan ubah skema database, nama tabel/kolom, migrasi SQL, atau RLS Supabase tanpa izin eksplisit.** UI saja diubah di frontend.
- **Jangan commit/push/deploy tanpa diminta.** Saat diminta push, commit hanya file yang relevan.
- **Wajib `npm.cmd run build` lulus sebelum push.** Saat dev server berjalan, hentikan dulu, `rm -rf .next`, build, lalu jalankan ulang dev server.
- **Jangan pernah menaruh secret di repo atau chat.** File env: `.env`, `.env.local`, `.env.*.local` (lihat `.gitignore` dan `.env.example`). `SUPABASE_SERVICE_ROLE_KEY` dan `HEALTH_CHECK_SECRET` hanya untuk server. Hanya `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` yang boleh berprefix `NEXT_PUBLIC_`.
- **Token warna maroon/gold terkunci.** Patuhi `DESIGN.md`: tanpa bayangan pada kartu dalam alur, tanpa pola hiasan/glow berlebih, ikon Lucide, target sentuh minimal 44px, kontras WCAG AA, tanpa em dash di teks UI (kecuali format judul yang diminta eksplisit), tanpa `transition-all`.
- **Animasi** hanya transform/opacity/height dan harus berhenti di `prefers-reduced-motion`.
- **Route `/peluang` dipertahankan** walaupun label tampilan sekarang "Pengembangan". Hal yang sama berlaku untuk nama modul internal `peluang` di `lib/roles.ts` dan folder Storage `peluang`.
- **File lokal yang belum dilacak Git** (jangan di-commit tanpa izin): `.agents/`, `.github/agents/`, `.github/hooks/`, `.github/skills/`, `SKILL.md`, `anti-slop/`, `antislop.md`, `skills-lock.json`. `DESIGN.md` sudah dilacak.

## 3. Status Terakhir (Selesai)

Semua sudah di-commit dan di-push ke `origin/main`:

- **Metadata SEO, Open Graph, dan Twitter Card** — `lib/site.ts` (URL situs, judul, deskripsi, helper `createPageMetadata`), `app/layout.tsx` (`metadataBase`, template judul, openGraph, twitter), `public/og-image.png` (1200x630, sekitar 65 KB), `app/robots.ts` (izinkan publik, blokir `/admin` dan `/api`, rujuk sitemap), `app/sitemap.ts` (rute statis + detail berita/program kerja/peluang), metadata lengkap di semua halaman publik termasuk detail. URL situs memakai `NEXT_PUBLIC_SITE_URL` dengan fallback `https://website-himsi-uajy.vercel.app` (didokumentasikan di `.env.example`). Perubahan editorial intro Beranda dibatalkan dan tidak di-commit.
- `2503623` **Ganti label tampilan Peluang menjadi Pengembangan** — Navbar (desktop, drawer, tab bawah), Footer, judul halaman `/peluang`, metadata `<title>Pengembangan — HIMSI UAJY</title>`, heading dan CTA beranda, filter/empty state, sidebar dan halaman admin `/admin/peluang`, pesan aksi, `lib/admin-nav.ts`, label validasi Zod, deskripsi metadata root. Route `/peluang` tetap.
- `c3d3929` **Pindahkan seksi dokumentasi ke akhir halaman program kerja** — seksi "Dokumentasi Kegiatan" tampil paling bawah setelah linimasa dan FAQ; urutan sub-navigasi ikut disesuaikan.
- `40f6c6f` **Pisahkan dokumentasi kegiatan dari panel pendaftaran program kerja** — panel "Pendaftaran & Panduan" hanya tampil jika ada link pendaftaran atau guidebook; link dokumentasi punya kartu dan tombol "Lihat Dokumentasi Kegiatan" sendiri; label/helper text form admin diperjelas.
- `46af371` **Tambah gerak halus dan halaman status di situs publik** — Lenis di layout publik, GSAP ScrollTrigger untuk bilah progres baca berita dan sub-navigasi program kerja, Motion untuk transisi filter dan akordeon FAQ, `loading.tsx`/`error.tsx` publik dan admin, daftar editorial sisa berita dan peluang, artikel terkait di detail berita.
- `01cecce` **Rapikan tampilan publik dan admin sesuai audit antislop**.
- Commit lama lain: `34bcb5b`, `6dd8f4b`, `9919edb`, `c5126f2`, `f9e0d39`.

Catatan audit keamanan read-only (tidak ada file diubah):

- Aman: tidak ada raw SQL/RPC, semua halaman admin memakai `requirePageAccess`, semua Server Action memakai `guardAdmin`/`saveRecord`/`deleteRecord`, `service_role` hanya di `lib/supabase/admin.ts` (tidak dipakai dan ber-`server-only`), tidak ada `dangerouslySetInnerHTML`/`innerHTML`, validasi Zod di server, 15 tabel ber-RLS, bucket `media` menolak SVG/HTML dan membatasi 3 MB serta folder per peran.
- Belum diperbaiki (rendah/sedang): belum ada CSP di `next.config.ts`; `.gitignore` belum menutup semua varian `.env.*`; validasi URL saat render (`short_link_url` di Footer, helper `safeHref`); iframe peta belum dibatasi ke host Google Maps; endpoint `/api/health` terbuka jika `HEALTH_CHECK_SECRET` kosong.
- `npm audit`: 0 kerentanan. `npm outdated`: hanya `@types/node` dan `typescript` (devDependency, upgrade mayor opsional).

## 4. Masalah Aktif / Sedang Dikerjakan

Tidak ada pekerjaan yang setengah jalan. Commit terakhir sudah bersih dan ter-push. Yang masih menunggu verifikasi manual:

- **Akordeon FAQ dan sub-navigasi 4 bagian** belum teruji di browser karena data contoh lokal tidak punya FAQ/branches.
- **Mode `prefers-reduced-motion`** belum diemulasikan di browser.
- **Kartu "Dokumentasi Kegiatan"** di detail program kerja belum terlihat langsung karena `album_url` di data contoh lokal masih `null`.
- **Halaman loading/error** baru terverifikasi lewat build.
- **Panel admin** tidak bisa dilihat tanpa sesi login Supabase.
- **Label "Pengembangan"** sudah diverifikasi lewat HTML hasil build dan HTTP 200, tetapi belum dicek visual di browser.

File yang baru disentuh di pekerjaan terakhir: `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `app/(public)/peluang/page.tsx`, `app/(public)/peluang/[slug]/page.tsx`, `app/(public)/page.tsx`, `components/public/OpportunitiesExplorer.tsx`, `lib/admin-nav.ts`, `app/admin/(panel)/peluang/page.tsx`, `app/admin/(panel)/peluang/actions.ts`, `app/admin/(panel)/page.tsx`, `app/admin/login/page.tsx`, `lib/admin/schemas.ts`, `app/layout.tsx`, `CONTEXT.md`.

## 5. Rencana Langkah Berikutnya

1. **Tambah Content-Security-Policy** di `next.config.ts` (mulai mode report-only, uji di preview/Vercel, lalu enforce).
2. **Perketat `.gitignore`** menjadi `.env*` dengan pengecualian `!.env.example`, dan pastikan `HEALTH_CHECK_SECRET` terisi di Vercel.
3. **Tambah helper `safeHref`** untuk semua URL dari database (termasuk `short_link_url` di Footer) dan batasi iframe peta di `/kontak` ke host Google Maps dengan atribut `sandbox`.
4. **Verifikasi visual di browser** untuk label "Pengembangan" (navbar, footer, beranda, `/peluang`, admin) dan uji FAQ/dokumentasi dengan data Supabase nyata.
5. **Opsional:** hapus `lib/supabase/admin.ts` jika tidak dipakai, hapus `image/x-icon` dari bucket `media`, dan pertimbangkan upgrade `typescript`/`@types/node`.

## 6. File Penting

**Halaman publik (`app/(public)/`)**
- `page.tsx` — beranda (hero, pengumuman, tenggat terdekat/pengembangan, program kerja, berita).
- `peluang/page.tsx`, `peluang/[slug]/page.tsx` — daftar dan detail pengembangan (route tetap `/peluang`).
- `program-kerja/page.tsx`, `program-kerja/[slug]/page.tsx` — daftar dan detail program kerja.
- `berita/page.tsx`, `berita/[slug]/page.tsx` — berita dan galeri.
- `tentang/page.tsx`, `akademik/page.tsx`, `kontak/page.tsx` — halaman lain.
- `layout.tsx` — membungkus halaman publik dengan `SmoothScroll` (Lenis).
- `loading.tsx`, `error.tsx` — UI status publik.

**Panel admin (`app/admin/`)**
- `login/page.tsx`, `login/actions.ts` — login pengurus (redirect selalu ke `/admin`).
- `(panel)/layout.tsx` — cek sesi dan profil, membungkus `AdminSidebar` + `ToastProvider`.
- `(panel)/page.tsx` — ringkasan modul sesuai peran.
- `(panel)/<modul>/page.tsx` dan `actions.ts` — CRUD per modul: `pengumuman`, `peluang`, `program-kerja`, `berita`, `pengurus`, `merchandise`, `jadwal-ujian`, `pengaturan`.
- `actions.ts` — `signOutAction`.

**Library & komponen kunci**
- `lib/supabase/` — `server.ts`, `client.ts`, `public.ts`, `admin.ts` (service role, tidak dipakai), `env.ts`.
- `lib/queries/public.ts` — semua query baca publik, cache, fallback data contoh.
- `lib/fallback-data.ts` — data contoh lokal untuk build/preview tanpa Supabase.
- `lib/admin/crud.ts` — `guardAdmin`, `saveRecord`, `deleteRecord`, `mapDbError`.
- `lib/admin/schemas.ts` — skema validasi Zod semua form admin (termasuk validasi URL).
- `lib/admin/queries.ts` — `fetchAdminRows`.
- `lib/auth.ts` — `getCurrentProfile`; `lib/admin/guard.ts` — `requirePageAccess`; `lib/roles.ts` — peran dan modul; `lib/admin-nav.ts` — label menu admin.
- `lib/labels.ts`, `lib/status.ts`, `lib/types.ts`.
- `lib/image/compress.ts` — kompresi WebP di browser (maks input 15 MB, target ±300 KB).
- `components/layout/Navbar.tsx`, `Footer.tsx` — navigasi dan tautan cepat.
- `components/public/` — `OpportunitiesExplorer.tsx`, `ProgramsExplorer.tsx`, `MembersExplorer.tsx`, `AcademicExplorer.tsx`, `FaqAccordion.tsx`, `EventSubNav.tsx`, `FilterResults.tsx`, `NewsReadingProgress.tsx`, `HeroSlideshow.tsx`, `HeroTextFx.tsx`, `Reveal.tsx`, `PageHeader.tsx`, `OpportunityCard.tsx`, `SmartImage.tsx` (di `components/SmartImage.tsx`).
- `components/admin/` — `CrudManager.tsx`, `ImageUploader.tsx`, `SettingsForm.tsx`, `ExamImport.tsx`, `AdminSidebar.tsx`, `LoginForm.tsx`.
- `components/providers/SmoothScroll.tsx` — provider Lenis + sinkron ScrollTrigger.

**Konfigurasi & database**
- `next.config.ts` — security headers (CSP belum ada) dan remote image pattern Supabase Storage.
- `proxy.ts` — penyegar sesi Supabase (pengganti `middleware.ts` di Next 16).
- `app/api/health/route.ts` — endpoint keep-alive dengan opsi `x-health-secret`.
- `app/globals.css` — token warna dan keyframe animasi CSS.
- `supabase/migrations/` — 12 migrasi SQL (jangan diubah tanpa izin); `supabase/admin_accounts.sql`; `supabase/seed.sql`.
- `DESIGN.md`, `README.md`, `.env.example`, `.gitignore`, `package.json`.
