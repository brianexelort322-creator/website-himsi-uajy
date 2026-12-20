-- =====================================================================
-- HIMSI UAJY 2026/2027 — Seed Data Contoh
-- Aman dijalankan ulang (on conflict do nothing). Ganti data contoh
-- dengan data resmi pengurus lewat panel admin setelah login.
-- Catatan: akun admin TIDAK dibuat di sini (lihat supabase/README.md).
-- =====================================================================

-- ---------------------------------------------------------------------
-- Pengaturan situs (satu baris)
-- ---------------------------------------------------------------------
insert into public.site_settings (
  id, period_label, cabinet_name, hero_title, hero_subtitle, hero_image_url,
  about_description, vision_text, mission_items, philosophy_text,
  instagram_handle, instagram_url, youtube_channel, youtube_url,
  short_link_label, short_link_url, address, maps_url, maps_embed_url,
  aspirasi_form_url, submit_opportunity_form_url, partnership_email, partnership_text,
  show_oprec_banner, oprec_title, oprec_description, oprec_deadline, oprec_cta_label, oprec_cta_url
)
values (
  1,
  '2026/2027',
  'Kabinet Red Warriors',
  'Pusat Informasi Resmi Mahasiswa Sistem Informasi UAJY',
  'Akses jadwal ujian prodi, info lomba teknologi, magang industri, dan program kerja HIMSI UAJY periode 2026/2027 dalam satu portal terpadu.',
  '/images/workshop-uiux.jpg',
  'Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta adalah organisasi kemahasiswaan resmi di bawah Program Studi Sistem Informasi Fakultas Teknologi Industri yang mewadahi aspirasi, pengembangan kompetensi, dan kontribusi sosial mahasiswa.',
  'Menjadikan HIMSI UAJY sebagai ruang kolaborasi yang adaptif, inklusif, dan berdampak nyata bagi pengembangan akademik, karakter kepemimpinan, serta kesiapan karier mahasiswa Sistem Informasi di ekosistem teknologi nasional.',
  array[
    'Menghadirkan pusat informasi akademik dan peluang karier yang transparan serta mudah diakses.',
    'Memfasilitasi peningkatan keterampilan teknis dan non-teknis melalui lokakarya serta kompetisi nasional.',
    'Memperkuat hubungan harmonis antara mahasiswa, dosen, alumni, dan mitra industri.'
  ],
  'Red Warriors memadukan ketajaman analisis sistem informasi dengan empati kemanusiaan. Warna maroon melambangkan keberanian dan komitmen pengabdian, sementara aksen emas menjadi penanda kualitas karya yang terukur dan berintegritas.',
  '@himsi.uajy', 'https://instagram.com/himsi.uajy',
  'HIMSI UAJY Official',     'https://youtube.com/@himsiuajy7005',
  's.id/himsiuajy', 'https://s.id/himsiuajy',
  'Kampus 3 Gedung Bonaventura UAJY, Jl. Babarsari No. 43, Caturtunggal, Depok, Sleman, Yogyakarta 55281',
  'https://maps.google.com/?q=Universitas+Atma+Jaya+Yogyakarta+Kampus+3',
  'https://www.google.com/maps?q=Universitas+Atma+Jaya+Yogyakarta+Kampus+3&output=embed',
  'https://forms.gle/himsi-uajy-aspirasi-2026',
  'https://forms.gle/himsi-uajy-kirim-info',
  'official.himsiuajy@gmail.com',
  'Kami membuka peluang kemitraan sponsor, media partner, dan kolaborasi acara untuk mahasiswa Sistem Informasi UAJY. Hubungi Divisi SOSHUM melalui email resmi.',
  false,
  'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
  'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
  null,
  'Selesai / Ditutup',
  '#'
)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Kontak divisi
-- ---------------------------------------------------------------------
insert into public.division_contacts (division, full_name, email, whatsapp, whatsapp_url, sort_order)
values
  ('PH', 'Pengurus Harian (PH)', 'ph.himsi@uajy.ac.id', '+62 812-2700-4101', 'https://wa.me/6281227004101', 1),
  ('PSDM', 'Pengembangan Sumber Daya Manusia', 'psdm.himsi@uajy.ac.id', '+62 812-2700-4102', 'https://wa.me/6281227004102', 2),
  ('SOSHUM', 'Sosial dan Hubungan Masyarakat', 'official.himsiuajy@gmail.com', '+62 812-2700-4103', 'https://wa.me/6281227004103', 3),
  ('KOMINFO', 'Komunikasi dan Informasi', 'kominfo.himsi@uajy.ac.id', '+62 812-2700-4104', 'https://wa.me/6281227004104', 4),
  ('USDA', 'Usaha Dana', 'usda.himsi@uajy.ac.id', '+62 812-2700-4105', 'https://wa.me/6281227004105', 5)
on conflict (division) do nothing;

-- ---------------------------------------------------------------------
-- Pengumuman
-- ---------------------------------------------------------------------
insert into public.announcements (title, summary, category, action_label, action_url, pinned, is_published)
values
  (
    'Jadwal Ujian Tengah Semester (UTS) Genap 2026/2027 Resmi Dirilis',
    'Mahasiswa Program Studi Sistem Informasi dapat memeriksa pembagian ruang, sesi, dan rentang NPM pada menu Akademik sebelum pelaksanaan ujian dimulai.',
    'Akademik', 'Lihat Jadwal Ujian', '/akademik', true, true
  ),
  (
    'Perpanjangan Pengumpulan Proposal PKM Skema AI & KC Tahap Internal',
    'Batas unggah draf proposal PKM tingkat fakultas diperpanjang hingga akhir pekan ini melalui portal kemahasiswaan.',
    'Kemahasiswaan', null, null, false, true
  ),
  (
    'Pendaftaran Delegasi Studi Banding HIMSI ke Yogyakarta Tech Hub',
    'Kuota terbatas untuk 25 mahasiswa aktif SI angkatan 2024 dan 2025. Prioritas pendaftar awal.',
    'Organisasi', null, null, false, true
  ),
  (
    'Pembaruan Jam Layanan Sekretariat HIMSI Kampus 3 Gedung Bonaventura',
    'Sekretariat dibuka setiap Senin–Jumat pukul 09.00–16.30 WIB untuk keperluan peminjaman inventaris dan konsultasi program.',
    'Sekretariat', null, null, false, true
  )
on conflict (title) do nothing;

-- ---------------------------------------------------------------------
-- Peluang (tenggat relatif terhadap waktu seed)
-- ---------------------------------------------------------------------
insert into public.opportunities (
  slug, title, type, organizer, summary, description, deadline, is_upcoming,
  location, fee, benefits, registration_url, poster_url, pinned, is_published
)
values
  (
    'uiux-design-challenge-nasional-2026',
    'UI/UX Design Challenge Nasional 2026',
    'lomba',
    'HIMSI UAJY x Jogja Digital Valley',
    'Kompetisi perancangan antarmuka dan pengalaman pengguna solusi layanan publik berbasis kecerdasan buatan untuk mahasiswa S1/D3 se-Indonesia.',
    'UI/UX Design Challenge Nasional 2026 menantang tim mahasiswa beranggotakan 2–3 orang untuk merancang prototipe aplikasi web atau mobile yang inklusif dan teruji. Finalis berkesempatan mempresentasikan karya di hadapan praktisi desain produk Yogyakarta dan memperebutkan total hadiah Rp12.000.000 serta sertifikat nasional.',
    now() + interval '3 days',
    false,
    'Daring & Final di Kampus 3 UAJY',
    'Rp75.000 / tim',
    '["Total hadiah pembinaan Rp12.000.000","Mentoring 1-on-1 bersama Lead Product Designer","Sertifikat keikutsertaan dan finalis nasional"]'::jsonb,
    'https://forms.gle/uiux-challenge-2026',
    '/images/workshop-uiux.jpg',
    true,
    true
  ),
  (
    'magang-product-analyst-gamatechno',
    'Magang Product Analyst & Business Intelligence',
    'magang',
    'PT Gamatechno Indonesia',
    'Program magang bersertifikat 4 bulan bagi mahasiswa Sistem Informasi semester 5–7 dengan uang saku bulanan dan konversi SKS.',
    'Terbuka bagi mahasiswa Sistem Informasi UAJY yang menguasai dasar pemodelan data SQL, perancangan dashboard analitik, dan dokumentasi kebutuhan perangkat lunak (BRD/PRD).',
    now() + interval '22 hours',
    false,
    'Yogyakarta (Hibrida)',
    'Dibayar (Uang Saku)',
    '["Uang saku bulanan kompetitif","Rekognisi konversi hingga 6 SKS MBKM","Pendampingan langsung tim analis produk"]'::jsonb,
    'https://forms.gle/gamatechno-intern-2026',
    '/images/tarts-stage.jpg',
    false,
    true
  ),
  (
    'oprec-panitia-tarts-4',
    'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
    'open_recruitment',
    'HIMSI UAJY',
    'Rekrutmen panitia terpadu untuk Technology Art Summit (T-ArtS) 4.0 dan Dies Natalis SI & HIMSI telah selesai.',
    'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi kepanitiaan selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
    now() - interval '10 days',
    false,
    'Kampus 3 Gedung Bonaventura UAJY',
    'Gratis',
    '["Pengalaman manajemen acara skala nasional","SK Kepanitiaan resmi fakultas","Relasi lintas angkatan dan mitra industri"]'::jsonb,
    '#',
    '/images/workshop-uiux.jpg',
    false,
    true
  ),
  (
    'kompetisi-business-plan-bpsi',
    'Kompetisi Business Plan & Sistem Informasi (BPSI)',
    'lomba',
    'Asosiasi Sistem Informasi Indonesia',
    'Lomba perencanaan bisnis digital berbasis sistem informasi untuk UMKM daerah dengan fokus keberlanjutan ekonomi.',
    'Peserta menyusun proposal model bisnis lengkap dengan rancangan arsitektur sistem informasi dan proyeksi finansial 3 tahun.',
    now() + interval '14 days',
    false,
    'Daring',
    'Rp50.000 / tim',
    '["Pendanaan inkubasi bagi 3 tim terbaik","Sertifikat nasional terakreditasi","Umpan balik tertulis dari dewan juri"]'::jsonb,
    'https://forms.gle/bpsi-nasional-2026',
    '/images/tarts-stage.jpg',
    false,
    true
  ),
  (
    'magang-frontend-engineer-nusakarya',
    'Magang Frontend Engineer (React & TypeScript)',
    'magang',
    'Studio Digital Nusakarya',
    'Kesempatan magang paruh waktu 20 jam/minggu membangun antarmuka web modern untuk mahasiswa aktif Yogyakarta.',
    'Kandidat akan bekerja bersama tim engineering untuk membangun komponen UI yang aksesibel, responsif, dan teruji menggunakan React serta Tailwind CSS.',
    now() + interval '19 days',
    false,
    'Daring / Sleman, Yogyakarta',
    'Dibayar (Uang Saku)',
    '["Jam kerja fleksibel menyesuaikan jadwal kuliah","Code review rutin dari Senior Frontend Engineer","Kesempatan kontrak kerja setelah lulus"]'::jsonb,
    'https://forms.gle/nusakarya-fe-2026',
    '/images/workshop-uiux.jpg',
    false,
    true
  ),
  (
    'beasiswa-riset-magang-cloud',
    'Beasiswa Riset & Magang Cloud Infrastructure',
    'magang',
    'CloudOne Academy Indonesia',
    'Pelatihan intensif dan magang proyek infrastruktur cloud beserta voucher ujian sertifikasi industri.',
    'Program pembinaan mahasiswa teknologi informasi untuk memahami arsitektur kontainer, CI/CD, dan pemantauan layanan cloud.',
    now() + interval '26 days',
    true,
    'Daring',
    'Gratis (Beasiswa Penuh)',
    '["Voucher ujian sertifikasi cloud senilai Rp2.500.000","Akses laboratorium cloud sandbox selama 6 bulan","Proyek portofolio bersama mentor industri"]'::jsonb,
    'https://forms.gle/cloudone-2026',
    '/images/tarts-stage.jpg',
    false,
    true
  ),
  (
    'hackathon-smart-campus-yogyakarta',
    'Hackathon Smart Campus Yogyakarta',
    'lomba',
    'Konsorsium Kampus DIY',
    'Kompetisi pengembangan purwarupa aplikasi kampus pintar selama 36 jam non-stop di Auditorium Kampus 3.',
    'Pendaftaran gelombang sebelumnya telah ditutup dan sedang memasuki tahap penjurian karya finalis.',
    now() - interval '4 days',
    false,
    'Yogyakarta',
    'Gratis',
    '["Total hadiah Rp15.000.000","Akses API kampus terbuka"]'::jsonb,
    'https://forms.gle/smart-campus-diy',
    '/images/tarts-stage.jpg',
    false,
    true
  ),
  (
    'oprec-asisten-lab-si',
    'Open Recruitment Asisten Laboratorium Sistem Informasi',
    'open_recruitment',
    'Laboratorium SI FTI UAJY',
    'Seleksi asisten praktikum Pemrograman Web, Basis Data, dan Rekayasa Perangkat Lunak semester gasal.',
    'Proses seleksi administrasi dan micro-teaching untuk periode ini telah selesai dilaksanakan.',
    now() - interval '12 days',
    false,
    'Lab SI Kampus 3 UAJY',
    'Gratis',
    '["Honorarium asisten praktikum","Sertifikat pengalaman mengajar"]'::jsonb,
    'https://forms.gle/aslab-si-uajy',
    '/images/workshop-uiux.jpg',
    false,
    true
  )
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Program kerja (event)
-- ---------------------------------------------------------------------
-- Hapus data contoh lama yang tidak lagi dipakai
 delete from public.events
 where slug in ('dies-natalis-si-21', 'pkm-digitalisasi-umkm', 'si-tech-clinic-api-aman');

insert into public.events (
  slug, title, tagline, category, summary, description, start_date, end_date, date_label, note,
  location, audience, poster_url, guidebook_url, registration_url, is_featured, is_published, sort_order
)
values
  (
    't-arts-4',
    'Technology Art Summit (T-ArtS) 4.0',
    'Kompetisi Teknologi, Desain, dan Inovasi Digital Tingkat Nasional',
    'Kompetisi',
    'Rangkaian lomba T-ArtS 4.0 hingga Februari 2027, digarap bersama Dies Natalis SI & HIMSI dalam satu kepanitiaan terpadu.',
    'Technology Art Summit (T-ArtS) 4.0 adalah ajang tahunan unggulan HIMSI UAJY yang mempertemukan talenta muda teknologi dan desain kreatif. Open recruitment panitia sudah selesai dan saat ini panitia terpadu bersama Dies Natalis SI & HIMSI memasuki tahap persiapan serta pelaksanaan rangkaian lomba hingga Februari 2027.',
    '2026-12-01', '2027-02-28',
    'Rangkaian Lomba hingga Februari 2027',
    'Satu kepanitiaan terpadu bersama Dies Natalis SI & HIMSI',
    'Auditorium Kampus 3 Gedung Bonaventura UAJY & Daring',
    'Siswa SMA/SMK Sederajat & Mahasiswa Aktif Nasional',
    '/images/tarts-stage.jpg',
    null, null,
    true, true, 1
  ),
  (
    'dies-natalis-si-himsi',
    'Dies Natalis SI & HIMSI',
    'Perayaan Kebersamaan Keluarga Besar Sistem Informasi UAJY',
    'Internal',
    'Rangkaian puncak Dies Natalis SI & HIMSI pada Maret 2027, digarap bersama T-ArtS 4.0 dalam satu kepanitiaan terpadu.',
    'Dies Natalis SI & HIMSI adalah momentum tahunan untuk merayakan perjalanan Program Studi Sistem Informasi UAJY sekaligus mempererat jejaring mahasiswa aktif, dosen, dan alumni. Acara ini merupakan rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan terpadu. Open recruitment panitia sudah selesai dan saat ini tahap persiapan menuju puncak acara pada Maret 2027.',
    '2026-12-01', '2027-03-31',
    'Maret 2027',
    'Rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan',
    'Kampus 3 Gedung Bonaventura UAJY',
    'Mahasiswa Aktif, Dosen, dan Alumni SI UAJY',
    '/images/workshop-uiux.jpg',
    null, null,
    true, true, 2
  ),
  (
    'innovation-week-7',
    'Innovation Week (I-Week) #7',
    'Ajang Inovasi dan Kompetisi Tahunan HIMSI UAJY',
    'Kompetisi',
    'Edisi ke-7 ajang inovasi dan kompetisi tahunan HIMSI UAJY.',
    'Innovation Week (I-Week) #7 merupakan edisi ke-7 ajang inovasi dan kompetisi tahunan HIMSI UAJY. Jadwal pelaksanaan masih menyesuaikan dan akan diumumkan melalui kanal resmi HIMSI UAJY.',
    '2027-12-31', null,
    'Menyesuaikan · 2027',
    '',
    'Kampus 3 Gedung Bonaventura UAJY',
    'Mahasiswa Sistem Informasi UAJY',
    '/images/workshop-uiux.jpg',
    null, null,
    false, true, 3
  )
on conflict (slug) do update set
  title = excluded.title,
  tagline = excluded.tagline,
  category = excluded.category,
  summary = excluded.summary,
  description = excluded.description,
  start_date = excluded.start_date,
  end_date = excluded.end_date,
  date_label = excluded.date_label,
  note = excluded.note,
  location = excluded.location,
  audience = excluded.audience,
  poster_url = excluded.poster_url,
  guidebook_url = excluded.guidebook_url,
  registration_url = excluded.registration_url,
  is_featured = excluded.is_featured,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order;

-- Linimasa resmi T-ArtS 4.0 & Dies Natalis SI & HIMSI (satu kepanitiaan terpadu)
delete from public.event_timeline
where event_id in (select id from public.events where slug in ('t-arts-4', 'dies-natalis-si-himsi'));

delete from public.event_branches
where event_id in (select id from public.events where slug in ('t-arts-4', 'dies-natalis-si-himsi'));

delete from public.event_faqs
where event_id in (select id from public.events where slug in ('t-arts-4', 'dies-natalis-si-himsi'));

insert into public.event_timeline (event_id, step_label, title, date_range, description, sort_order)
select e.id, t.step_label, t.title, t.date_range, t.description, t.sort_order
from public.events e
cross join (values
  ('01', 'Open Recruitment Panitia', 'Selesai / Ditutup', 'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup.', 1),
  ('02', 'Persiapan & Koordinasi Kepanitiaan', 'Desember 2026 – Januari 2027', 'Panitia terpadu menyiapkan rangkaian lomba, acara puncak, dan publikasi.', 2),
  ('03', 'Rangkaian Lomba', 'Hingga Februari 2027', 'Pelaksanaan dan penjurian rangkaian lomba T-ArtS 4.0.', 3),
  ('04', 'Puncak Dies Natalis SI & HIMSI', 'Maret 2027', 'Rangkaian puncak bersama Dies Natalis SI & HIMSI dalam satu kepanitiaan.', 4)
) as t(step_label, title, date_range, description, sort_order)
where e.slug = 't-arts-4';

insert into public.event_timeline (event_id, step_label, title, date_range, description, sort_order)
select e.id, t.step_label, t.title, t.date_range, t.description, t.sort_order
from public.events e
cross join (values
  ('01', 'Open Recruitment Panitia', 'Selesai / Ditutup', 'Pendaftaran panitia Dies Natalis SI & HIMSI yang tergabung dalam kepanitiaan terpadu bersama T-ArtS 4.0 telah ditutup.', 1),
  ('02', 'Persiapan Kepanitiaan', 'Desember 2026 – Februari 2027', 'Panitia terpadu menyiapkan rangkaian Dies Natalis SI & HIMSI bersama T-ArtS 4.0.', 2),
  ('03', 'Puncak Dies Natalis SI & HIMSI', 'Maret 2027', 'Rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan.', 3)
) as t(step_label, title, date_range, description, sort_order)
where e.slug = 'dies-natalis-si-himsi';

-- ---------------------------------------------------------------------
-- Berita
-- ---------------------------------------------------------------------
insert into public.news (slug, title, category, excerpt, body, cover_url, album_url, author, is_published, published_at)
values
  (
    'tim-si-uajy-juara-1-uiux-competition-2026',
    'Tim Mahasiswa SI UAJY Raih Juara 1 Nasional UI/UX Competition 2026',
    'Prestasi',
    'Mengusung inovasi aksesibilitas layanan transportasi publik bagi penyandang disabilitas netra, tim "Aksara UI" dari SI UAJY mengungguli 140 tim peserta nasional.',
    E'Tim mahasiswa Program Studi Sistem Informasi Universitas Atma Jaya Yogyakarta yang tergabung dalam kelompok Aksara UI berhasil meraih Juara 1 pada ajang Nasional UI/UX Competition 2026 di Surabaya.\n\nKarya yang diusung berupa aplikasi pendamping navigasi halte berbasis umpan balik haptik dan panduan suara kontekstual. Sebelum tahap final, tim melakukan pengujian langsung bersama komunitas tunanetra di Yogyakarta untuk memvalidasi alur navigasi.\n\nKetua HIMSI UAJY periode 2026/2027 menyampaikan bahwa capaian ini menjadi dorongan bagi mahasiswa SI lainnya untuk aktif mengikuti inkubasi dan klinik desain yang rutin difasilitasi oleh Divisi PSDM.',
    '/images/tarts-stage.jpg',
    'https://drive.google.com/drive/folders/album-uiux-competition-2026',
    'Divisi KOMINFO HIMSI',
    true,
    now() - interval '3 days'
  ),
  (
    'himsi-uajy-luncurkan-kabinet-red-warriors',
    'HIMSI UAJY Resmi Luncurkan Kabinet Red Warriors Periode 2026/2027',
    'Rilis Pers',
    'Pelantikan 42 pengurus baru menandai dimulainya program kerja berbasis kolaborasi industri, riset mahasiswa, dan pengabdian masyarakat digital.',
    E'Sebanyak 42 mahasiswa resmi dilantik sebagai pengurus Himpunan Mahasiswa Sistem Informasi (HIMSI) UAJY periode 2026/2027 di Ruang Seminar Gedung Bonaventura.\n\nKabinet Red Warriors memfokuskan empat pilar gerak utama: penguatan kompetensi teknis mahasiswa, transparansi informasi akademik satu pintu, pengabdian UMKM berbasis sistem informasi, serta perluasan kemitraan nasional.',
    '/images/workshop-uiux.jpg',
    'https://drive.google.com/drive/folders/album-pelantikan-2026',
    'Pengurus Harian HIMSI',
    true,
    now() - interval '10 days'
  ),
  (
    'rangkuman-si-tech-clinic-portofolio-magang',
    'Rangkuman SI Tech Clinic: Persiapan Portofolio Magang Sebelum Semester 6',
    'Akademik',
    'Catatan penting dari sesi bedah CV dan studi kasus bersama alumni Sistem Informasi yang kini berkarier sebagai Product Manager dan System Analyst.',
    E'Menyusun portofolio tidak selalu harus menunggu proyek berskala besar. Studi kasus tugas kuliah yang didokumentasikan dengan alur masalah, solusi, dan dampak terukur sudah menjadi nilai tambah kuat saat melamar magang.\n\nMateri presentasi dan rekaman sesi tanya jawab dapat diakses mahasiswa melalui tautan arsip akademik yang tersedia di portal HIMSI UAJY.',
    '/images/workshop-uiux.jpg',
    'https://youtube.com/@himsiuajy7005',
    'Divisi PSDM HIMSI',
    true,
    now() - interval '17 days'
  ),
  (
    'pre-order-korsa-merchandise-2026-2027',
    'Pre-Order Korsa & Merchandise Resmi HIMSI Kabinet 2026/2027 Dibuka',
    'Kegiatan',
    'Divisi Usaha Dana merilis koleksi Korsa resmi berbahan American Drill premium serta lanyard edisi kabinet baru untuk seluruh mahasiswa SI.',
    E'Pemesanan gelombang pertama dibuka hingga akhir bulan ini melalui formulir resmi yang terhubung pada halaman Kontak & Merchandise.\n\nSeluruh hasil pengelolaan dana usaha dikembalikan untuk mendukung operasional kegiatan kemahasiswaan dan subsidi delegasi lomba mahasiswa SI UAJY.',
    '/images/merch-himsi.jpg',
    null,
    'Divisi USDA HIMSI',
    true,
    now() - interval '23 days'
  )
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- Galeri (tautan eksternal)
-- ---------------------------------------------------------------------
insert into public.galleries (title, description, platform, external_url, cover_url, event_date, photo_count, is_published, sort_order)
values
  ('Pelantikan Pengurus HIMSI 2026/2027', 'Dokumentasi pelantikan Kabinet Red Warriors.', 'Google Drive', 'https://drive.google.com/drive/folders/pelantikan-himsi-2026', '/images/tarts-stage.jpg', '2026-12-08', '84 Foto', true, 1),
  ('SI Tech Clinic: API & Testing', 'Album kegiatan lokakarya teknis bersama alumni.', 'Google Drive', 'https://drive.google.com/drive/folders/tech-clinic-2026', '/images/workshop-uiux.jpg', '2026-11-28', '52 Foto', true, 2),
  ('Aftermovie T-ArtS Edisi Sebelumnya', 'Video dokumentasi T-ArtS di kanal YouTube resmi.', 'YouTube',     'https://youtube.com/@himsiuajy7005', '/images/tarts-stage.jpg', '2026-03-14', 'Video 4K', true, 3)
on conflict (title) do nothing;

-- ---------------------------------------------------------------------
-- Pengurus
-- ---------------------------------------------------------------------
insert into public.members (name, position, division, batch, photo_url, sort_order, is_active)
values
  -- Pengurus Harian
  ('Jeremy Brian Loodwiyk Tasiam', 'Ketua', 'PH', 'SI 2025', '/images/pengurus/jeremy-brian-loodwiyk-tasiam.webp', 1, true),
  ('Hugo Bayu Wijaksara', 'Wakil Ketua', 'PH', 'SI 2025', '/images/pengurus/hugo-bayu-wijaksara.webp', 2, true),
  ('Stephanie Juliana', 'Bendahara', 'PH', 'SI 2025', '/images/pengurus/stephanie-juliana.webp', 3, true),
  ('Gabrelia Indry Putri Ririhena', 'Sekretaris', 'PH', 'SI 2025', '/images/pengurus/gabrelia-indry-putri-ririhena.webp', 4, true),
  -- Sosial dan Hubungan Masyarakat
  ('Rossa Imanuela', 'Koordinator', 'SOSHUM', 'SI 2025', '/images/pengurus/rossa-imanuela.webp', 5, true),
  ('Cristi Vanesia br Surbakti', 'Anggota', 'SOSHUM', 'SI 2025', '/images/pengurus/cristi-vanesia-br-surbakti.webp', 6, true),
  ('I Putu Agus Rian Adriana', 'Anggota', 'SOSHUM', 'SI 2025', '/images/pengurus/i-putu-agus-rian-adriana.webp', 7, true),
  ('Caesar Filbert', 'Anggota', 'SOSHUM', 'SI 2026', '/images/pengurus/caesar-filbert.webp', 8, true),
  ('Ni Nyoman Anggraini', 'Anggota', 'SOSHUM', 'SI 2026', '/images/pengurus/ni-nyoman-anggraini.webp', 9, true),
  ('Indah Aulia', 'Anggota', 'SOSHUM', 'SI 2026', '/images/pengurus/indah-aulia.webp', 10, true),
  ('Resmita Egry Simbolon', 'Anggota', 'SOSHUM', 'SI 2026', '/images/pengurus/resmita-egry-simbolon.webp', 11, true),
  ('Jeremy Christopher Lie', 'Anggota', 'SOSHUM', 'SI 2026', '/images/pengurus/jeremy-christopher-lie.webp', 12, true),
  -- Pengembangan Sumber Daya Manusia
  ('Modesty Marsiana Pardosi', 'Koordinator', 'PSDM', 'SI 2025', '/images/pengurus/modesty-marsiana-pardosi.webp', 13, true),
  ('Hildegardis Sagrada', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/hildegardis-sagrada.webp', 14, true),
  ('Jovanda Ginting', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/jovanda-ginting.webp', 15, true),
  ('Maria Meliana Cantika Sukmarina', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/maria-meliana-cantika-sukmarina.webp', 16, true),
  ('Anggi Lyou Jill Lo', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/anggi-lyou-jill-lo.webp', 17, true),
  ('Angela Clauina', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/angela-clauina.webp', 18, true),
  ('Albertine Angeliani Trivita', 'Anggota', 'PSDM', 'SI 2026', '/images/pengurus/albertine-angeliani-trivita.webp', 19, true),
  -- Komunikasi dan Informasi
  ('Rivan Prima Setiawan', 'Koordinator', 'KOMINFO', 'SI 2025', '/images/pengurus/rivan-prima-setiawan.webp', 20, true),
  ('Renjy Fiola', 'Anggota', 'KOMINFO', 'SI 2026', '/images/pengurus/renjy-fiola.webp', 21, true),
  ('Toni Wang', 'Anggota', 'KOMINFO', 'SI 2026', '/images/pengurus/toni-wang.webp', 22, true),
  ('Mario Gamaliel', 'Anggota', 'KOMINFO', 'SI 2026', '/images/pengurus/mario-gamaliel.webp', 23, true),
  ('Agnes Elysia Gunawan', 'Anggota', 'KOMINFO', 'SI 2026', '/images/pengurus/agnes-elysia-gunawan.webp', 24, true),
  -- Usaha Dana
  ('Nathania Sherin Jean Pabara', 'Koordinator', 'USDA', 'SI 2025', '/images/pengurus/nathania-sherin-jean-pabara.webp', 25, true),
  ('Gemma Istiqomah', 'Anggota', 'USDA', 'SI 2025', '/images/pengurus/gemma-istiqomah.webp', 26, true),
  ('Basilius Mispogasa May Axell Dunawan', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/basilius-mispogasa-may-axell-dunawan.webp', 27, true),
  ('Joseph Alexander Pratama', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/joseph-alexander-pratama.webp', 28, true),
  ('Jocelyn Pangestu', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/jocelyn-pangestu.webp', 29, true),
  ('Kenny Wijaya', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/kenny-wijaya.webp', 30, true),
  ('Relita Br Sembiring', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/relita-br-sembiring.webp', 31, true),
  ('Jocelyn Yennifer Hiu', 'Anggota', 'USDA', 'SI 2026', '/images/pengurus/jocelyn-yennifer-hiu.webp', 32, true)on conflict (name, division) do update set
  position = excluded.position,
  batch = excluded.batch,
  photo_url = excluded.photo_url,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;

-- ---------------------------------------------------------------------
-- Merchandise
-- ---------------------------------------------------------------------
insert into public.merchandise (name, description, price, sizes, size_guide, po_open, po_coming_soon, order_url, image_url, is_published, sort_order)
values
  (
    'Korsa Resmi HIMSI UAJY 2026/2027',
    'Bahan American Drill maroon eksklusif dengan bordir emblem HIMSI dan nama jurusan di lengan.',
    165000, '["S","M","L","XL","XXL"]'::jsonb,
    'Ukuran given: S (lingkar dada 96 cm), M (100 cm), L (104 cm), XL (108 cm), XXL (112 cm).',
    true, false, 'https://forms.gle/po-korsa-himsi-2026', '/images/merch-himsi.jpg', true, 1
  ),
  (
    'Lanyard & Card Holder Kabinet Red Warriors',
    'Tali tisu lembut cetak dua sisi lengkap dengan kait logam dan tempat KTM transparan.',
    35000, '[]'::jsonb, '',
    true, false, 'https://wa.me/6281227004105?text=Halo%20USDA%20HIMSI,%20saya%20ingin%20pesan%20Lanyard', '/images/merch-himsi.jpg', true, 2
  ),
  (
    'Totebag Kanvas "System Thinker" Edisi Terbatas',
    'Kanvas tebal 12oz muat laptop 15 inci dengan saku dalam dan ritsleting penutup.',
    65000, '[]'::jsonb, '',
    false, true, 'https://forms.gle/po-totebag-himsi', '/images/merch-himsi.jpg', true, 3
  )
on conflict (name) do nothing;

-- ---------------------------------------------------------------------
-- Jadwal ujian
-- ---------------------------------------------------------------------
insert into public.exam_schedules (
  exam_type, course_code, course_name, class_name, day, exam_date, start_time, end_time, room, npm_start, npm_end, lecturer, semester
)
values
  ('UTS', 'SI301', 'Pemrograman Web Lanjut', 'A', 'Senin', '2027-01-12', '08:00', '09:40', 'Lab SI 1 (R. 3312)', 241712001, 241712045, 'Y. Sigit Purnomo, S.T., M.Kom.', 'Genap 2026/2027'),
  ('UTS', 'SI301', 'Pemrograman Web Lanjut', 'B', 'Senin', '2027-01-12', '10:00', '11:40', 'Lab SI 2 (R. 3314)', 241712046, 241712090, 'Y. Sigit Purnomo, S.T., M.Kom.', 'Genap 2026/2027'),
  ('UTS', 'SI204', 'Basis Data Terdistribusi', 'A', 'Selasa', '2027-01-13', '08:00', '09:40', 'R. 3405 (Ged. Bonaventura)', 251713001, 251713042, 'Clara Hetty Primasari, S.T., M.Cs.', 'Genap 2026/2027'),
  ('UTS', 'SI308', 'Rekayasa Perangkat Lunak', 'C', 'Rabu', '2027-01-14', '13:00', '14:40', 'R. 3402 (Ged. Bonaventura)', 241712091, 241712132, 'A. Djoko Budiyanto, Dr., Ir., M.Eng.', 'Genap 2026/2027'),
  ('UTS', 'SI402', 'Sistem Enterprise & ERP', 'A', 'Kamis', '2027-01-15', '10:00', '11:40', 'Lab Enterprise (R. 3318)', 231711001, 231711048, 'P. Yudi Dwi Arliyanto, S.T., M.T.', 'Genap 2026/2027'),
  ('UTS', 'SI312', 'Keamanan Informasi & Audit TI', 'B', 'Jumat', '2027-01-16', '08:00', '09:40', 'R. 3408 (Ged. Bonaventura)', 241712046, 241712090, 'B. Yudiarto, S.Kom., M.Sc.', 'Genap 2026/2027'),
  ('UAS', 'SI301', 'Pemrograman Web Lanjut', 'A', 'Senin', '2027-03-15', '08:00', '10:00', 'Lab SI 1 (R. 3312)', 241712001, 241712045, 'Y. Sigit Purnomo, S.T., M.Kom.', 'Genap 2026/2027'),
  ('UAS', 'SI405', 'Manajemen Proyek Teknologi Informasi', 'B', 'Rabu', '2027-03-17', '13:00', '15:00', 'R. 3401 (Ged. Bonaventura)', 231711049, 231711095, 'S. Widiastuti, S.T., M.Kom.', 'Genap 2026/2027')
on conflict (exam_type, course_code, class_name, exam_date, start_time) do nothing;

-- ---------------------------------------------------------------------
-- Tautan penting prodi (halaman Akademik)
-- ---------------------------------------------------------------------
insert into public.important_links (title, description, url, category, sort_order, is_published)
values
  ('Kalender Akademik UAJY 2026/2027', 'Jadwal perkuliahan, masa KRS, UTS, UAS, dan libur akademik resmi universitas.', 'https://www.uajy.ac.id', 'Kalender', 1, true),
  ('Template Proposal Skripsi & KP Prodi SI', 'Format dokumen Word/LaTeX resmi Program Studi Sistem Informasi FTI UAJY.', 'https://fti.uajy.ac.id', 'Dokumen', 2, true),
  ('Panduan Konversi SKS MBKM & Magang', 'Alur pengajuan persetujuan dosen pembimbing akademik dan pelaporan akhir.', 'https://fti.uajy.ac.id', 'Panduan', 3, true),
  ('Portal SITUS & Presensi Mahasiswa', 'Akses kartu rencana studi, transkrip nilai sementara, dan tagihan administrasi.', 'https://situs.uajy.ac.id', 'Sistem', 4, true)
on conflict (title) do nothing;
