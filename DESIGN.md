# Arah Desain HIMSI UAJY

Dokumen ini mencatat arah desain dan alasan keputusan visual (R-31, R-37).

## Identitas

Portal informasi organisasi kemahasiswaan Himpunan Mahasiswa Sistem Informasi
Universitas Atma Jaya Yogyakarta (HIMSI UAJY) untuk mahasiswa dan mitra.
Bahasa visual: editorial maroon dan emas, rapi, informatif.

## Dial

- ENERGY 2: gerak dan aksen sedang, tidak berisik.
- RHYTHM 2: jarak antarseksi teratur, ritme sedang.
- MOTION 2: animasi masuk singkat dan hover halus, selalu berhenti pada
  `prefers-reduced-motion`.

## Token warna

Sumber: `app/globals.css`. Token terkunci, tidak boleh diganti tanpa keputusan pemilik.

- Maroon: `maroon`, `maroon-dark`, `maroon-tint`.
- Emas: `gold` sebagai aksen identitas (garis, fokus, CTA utama).
- Netral: `surface`, `surface-subtle`, `border`, `ink`, `ink-muted`.
- Status: `status-success`, `status-warning`, `status-critical`.

Kontras teks memenuhi WCAG AA.

## Aturan visual

- **Latar header halaman (`PageHeader`)**: maroon pekat `maroon-dark` untuk
  memisahkan judul halaman dari isi. Satu garis emas tipis di tepi bawah sebagai
  aksen identitas. Tanpa pola titik, glow radial, watermark, atau gradasi hiasan
  (R-01, R-07, R-13).
- **Bayangan (R-12)**: hanya untuk elemen yang mengambang di atas halaman:
  modal, drawer navigasi, toast, dan header sticky saat halaman digulir. Kartu
  dalam alur halaman memakai `border` tanpa bayangan; elevasi tidak dipakai
  sebagai hiasan default.
- **Blur (R-10)**: maksimal satu elemen, hanya overlay modal.
- **Ikon (R-04)**: ikon Lucide dipilih karena relevan dengan isi (mis. `Clock`
  untuk status waktu). Tidak ada Sparkles, Star, atau kilat sebagai ikon fitur.
- **Panah R-08**: chevron/panah hanya sebagai penanda "buka detail" atau
  breadcrumb.
- **Gerak (R-19)**: fade-up memandu perhatian saat konten masuk; hover memakai
  perubahan warna atau border. Semua berhenti pada `prefers-reduced-motion`.
- **Pustaka gerak**:
  - **Lenis** untuk smooth scroll di halaman publik (`components/providers/SmoothScroll.tsx`),
    dengan `respectReducedMotion: true` dan sinkronisasi ke GSAP ScrollTrigger.
    Halaman admin tetap memakai scroll native. Drawer dan modal menghentikan Lenis
    saat terbuka.
  - **GSAP ScrollTrigger** untuk bilah progres baca berita (`NewsReadingProgress`)
    dan penanda bagian aktif sub-navigasi program kerja (`EventSubNav`).
  - **Motion** (`motion/react`) untuk transisi hasil filter (`FilterResults`) dan
    buka-tutup akordeon FAQ. Durasi singkat (180-240ms), hanya opacity/transform/height.
- **Tipografi (R-06)**: font display untuk judul, sans untuk isi, sesuai token
  di `app/globals.css`.
- **Target sentuh (R-03)**: minimal 44px pada kontrol interaktif.
- **Kursor (R-39)**: `pointer` untuk kontrol aktif, `not-allowed` untuk kontrol
  nonaktif, diatur sekali di lapisan dasar `app/globals.css`.
