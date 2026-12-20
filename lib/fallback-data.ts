import type {
  Announcement,
  DivisionContact,
  EventDetail,
  EventItem,
  ExamSchedule,
  Gallery,
  ImportantLink,
  Member,
  MerchandiseItem,
  NewsItem,
  Opportunity,
  SiteSettings,
} from '@/lib/types';

/**
 * Data contoh lokal. Dipakai hanya bila Supabase belum dihubungkan
 * (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY kosong) agar halaman publik tetap
 * bisa dibangun dan dipratinjau. Setelah Supabase terhubung, data dari
 * database selalu diprioritaskan.
 */

export const FALLBACK_SETTINGS: SiteSettings = {
  period_label: '2026/2027',
  cabinet_name: 'Kabinet Red Warriors',
  hero_title: 'Pusat Informasi Resmi Mahasiswa Sistem Informasi UAJY',
  hero_subtitle:
    'Akses jadwal ujian prodi, info lomba teknologi, magang industri, dan program kerja HIMSI UAJY periode 2026/2027 dalam satu portal terpadu.',
  hero_image_url: '/images/workshop-uiux.jpg',
  logo_url: null,
  favicon_url: null,
  banner_url: null,
  about_description:
    'Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta adalah organisasi kemahasiswaan resmi di bawah Program Studi Sistem Informasi Fakultas Teknologi Industri yang mewadahi aspirasi, pengembangan kompetensi, dan kontribusi sosial mahasiswa.',
  vision_text:
    'Menjadikan HIMSI UAJY sebagai ruang kolaborasi yang adaptif, inklusif, dan berdampak nyata bagi pengembangan akademik, karakter kepemimpinan, serta kesiapan karier mahasiswa Sistem Informasi di ekosistem teknologi nasional.',
  mission_items: [
    'Menghadirkan pusat informasi akademik dan peluang karier yang transparan serta mudah diakses.',
    'Memfasilitasi peningkatan keterampilan teknis dan non-teknis melalui lokakarya serta kompetisi nasional.',
    'Memperkuat hubungan harmonis antara mahasiswa, dosen, alumni, dan mitra industri.',
  ],
  philosophy_text:
    'Red Warriors memadukan ketajaman analisis sistem informasi dengan empati kemanusiaan. Warna maroon melambangkan keberanian dan komitmen pengabdian, sementara aksen emas menjadi penanda kualitas karya yang terukur dan berintegritas.',
  instagram_handle: '@himsi.uajy',
  instagram_url: 'https://instagram.com/himsi.uajy',
  youtube_channel: 'HIMSI UAJY Official',
  youtube_url: 'https://youtube.com/@himsiuajy7005',
  short_link_label: 's.id/himsiuajy',
  short_link_url: 'https://s.id/himsiuajy',
  address:
    'Kampus 3 Gedung Bonaventura UAJY, Jl. Babarsari No. 43, Caturtunggal, Depok, Sleman, Yogyakarta 55281',
  maps_url: 'https://maps.google.com/?q=Universitas+Atma+Jaya+Yogyakarta+Kampus+3',
  maps_embed_url:
    'https://www.google.com/maps?q=Universitas+Atma+Jaya+Yogyakarta+Kampus+3&output=embed',
  aspirasi_form_url: 'https://forms.gle/himsi-uajy-aspirasi-2026',
  submit_opportunity_form_url: 'https://forms.gle/himsi-uajy-kirim-info',
  partnership_email: 'official.himsiuajy@gmail.com',
  partnership_text:
    'Kami membuka peluang kemitraan sponsor, media partner, dan kolaborasi acara untuk mahasiswa Sistem Informasi UAJY. Hubungi Divisi SOSHUM melalui email resmi.',
  official_email: 'official.himsiuajy@gmail.com',
  whatsapp_number: '+62 812-2700-4101',
  whatsapp_url: 'https://wa.me/6281227004101',
  service_hours: 'Senin–Jumat, 09.00–16.30 WIB',
  facebook_handle: 'HIMSI UAJY',
  facebook_url: 'https://facebook.com/himsi.uajy',
  show_oprec_banner: false,
  oprec_title: 'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
  oprec_description:
    'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
  oprec_deadline: null,
  oprec_cta_label: 'Selesai / Ditutup',
  oprec_cta_url: '#',
};

export const FALLBACK_CONTACTS: DivisionContact[] = [
  { division: 'PH', full_name: 'Pengurus Harian (PH)', email: 'ph.himsi@uajy.ac.id', whatsapp: '+62 812-2700-4101', whatsapp_url: 'https://wa.me/6281227004101', sort_order: 1 },
  { division: 'PSDM', full_name: 'Pengembangan Sumber Daya Manusia', email: 'psdm.himsi@uajy.ac.id', whatsapp: '+62 812-2700-4102', whatsapp_url: 'https://wa.me/6281227004102', sort_order: 2 },
  { division: 'SOSHUM', full_name: 'Sosial dan Hubungan Masyarakat', email: 'official.himsiuajy@gmail.com', whatsapp: '+62 812-2700-4103', whatsapp_url: 'https://wa.me/6281227004103', sort_order: 3 },
  { division: 'KOMINFO', full_name: 'Komunikasi dan Informasi', email: 'kominfo.himsi@uajy.ac.id', whatsapp: '+62 812-2700-4104', whatsapp_url: 'https://wa.me/6281227004104', sort_order: 4 },
  { division: 'USDA', full_name: 'Usaha Dana', email: 'usda.himsi@uajy.ac.id', whatsapp: '+62 812-2700-4105', whatsapp_url: 'https://wa.me/6281227004105', sort_order: 5 },
];

export const FALLBACK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'Jadwal Ujian Tengah Semester (UTS) Genap 2026/2027 Resmi Dirilis',
    summary:
      'Mahasiswa Program Studi Sistem Informasi dapat memeriksa pembagian ruang, sesi, dan rentang NPM pada menu Akademik sebelum pelaksanaan ujian dimulai.',
    category: 'Akademik',
    action_label: 'Lihat Jadwal Ujian',
    action_url: '/akademik',
    pinned: true,
    is_published: true,
    published_at: '2026-12-15T09:00:00+07:00',
  },
  {
    id: 'a2',
    title: 'Perpanjangan Pengumpulan Proposal PKM Skema AI & KC Tahap Internal',
    summary:
      'Batas unggah draf proposal PKM tingkat fakultas diperpanjang hingga akhir pekan ini melalui portal kemahasiswaan.',
    category: 'Kemahasiswaan',
    action_label: null,
    action_url: null,
    pinned: false,
    is_published: true,
    published_at: '2026-12-12T09:00:00+07:00',
  },
  {
    id: 'a3',
    title: 'Pendaftaran Delegasi Studi Banding HIMSI ke Yogyakarta Tech Hub',
    summary:
      'Kuota terbatas untuk 25 mahasiswa aktif SI angkatan 2024 dan 2025. Prioritas pendaftar awal.',
    category: 'Organisasi',
    action_label: null,
    action_url: null,
    pinned: false,
    is_published: true,
    published_at: '2026-12-10T09:00:00+07:00',
  },
  {
    id: 'a4',
    title: 'Pembaruan Jam Layanan Sekretariat HIMSI Kampus 3 Gedung Bonaventura',
    summary:
      'Sekretariat dibuka setiap Senin–Jumat pukul 09.00–16.30 WIB untuk keperluan peminjaman inventaris dan konsultasi program.',
    category: 'Sekretariat',
    action_label: null,
    action_url: null,
    pinned: false,
    is_published: true,
    published_at: '2026-12-08T09:00:00+07:00',
  },
];

export const FALLBACK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'o1',
    slug: 'uiux-design-challenge-nasional-2026',
    title: 'UI/UX Design Challenge Nasional 2026',
    type: 'lomba',
    organizer: 'HIMSI UAJY x Jogja Digital Valley',
    summary:
      'Kompetisi perancangan antarmuka dan pengalaman pengguna solusi layanan publik berbasis kecerdasan buatan untuk mahasiswa S1/D3 se-Indonesia.',
    description:
      'UI/UX Design Challenge Nasional 2026 menantang tim mahasiswa beranggotakan 2–3 orang untuk merancang prototipe aplikasi web atau mobile yang inklusif dan teruji. Finalis berkesempatan mempresentasikan karya di hadapan praktisi desain produk Yogyakarta dan memperebutkan total hadiah Rp12.000.000 serta sertifikat nasional.',
    deadline: '2027-01-05T23:59:00+07:00',
    is_upcoming: false,
    location: 'Daring & Final di Kampus 3 UAJY',
    fee: 'Rp75.000 / tim',
    benefits: [
      'Total hadiah pembinaan Rp12.000.000',
      'Mentoring 1-on-1 bersama Lead Product Designer',
      'Sertifikat keikutsertaan dan finalis nasional',
    ],
    registration_url: 'https://forms.gle/uiux-challenge-2026',
    poster_url: '/images/workshop-uiux.jpg',
    pinned: true,
    is_published: true,
  },
  {
    id: 'o2',
    slug: 'magang-product-analyst-gamatechno',
    title: 'Magang Product Analyst & Business Intelligence',
    type: 'magang',
    organizer: 'PT Gamatechno Indonesia',
    summary:
      'Program magang bersertifikat 4 bulan bagi mahasiswa Sistem Informasi semester 5–7 dengan uang saku bulanan dan konversi SKS.',
    description:
      'Terbuka bagi mahasiswa Sistem Informasi UAJY yang menguasai dasar pemodelan data SQL, perancangan dashboard analitik, dan dokumentasi kebutuhan perangkat lunak (BRD/PRD).',
    deadline: '2027-01-08T23:59:00+07:00',
    is_upcoming: false,
    location: 'Yogyakarta (Hibrida)',
    fee: 'Dibayar (Uang Saku)',
    benefits: [
      'Uang saku bulanan kompetitif',
      'Rekognisi konversi hingga 6 SKS MBKM',
      'Pendampingan langsung tim analis produk',
    ],
    registration_url: 'https://forms.gle/gamatechno-intern-2026',
    poster_url: '/images/tarts-stage.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o3',
    slug: 'oprec-panitia-tarts-4',
    title: 'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
    type: 'open_recruitment',
    organizer: 'HIMSI UAJY',
    summary:
      'Rekrutmen panitia terpadu untuk Technology Art Summit (T-ArtS) 4.0 dan Dies Natalis SI & HIMSI telah selesai.',
    description:
      'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi kepanitiaan selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
    deadline: '2026-12-05T23:59:00+07:00',
    is_upcoming: false,
    location: 'Kampus 3 Gedung Bonaventura UAJY',
    fee: 'Gratis',
    benefits: [
      'Pengalaman manajemen acara skala nasional',
      'SK Kepanitiaan resmi fakultas',
      'Relasi lintas angkatan dan mitra industri',
    ],
    registration_url: '#',
    poster_url: '/images/workshop-uiux.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o4',
    slug: 'kompetisi-business-plan-bpsi',
    title: 'Kompetisi Business Plan & Sistem Informasi (BPSI)',
    type: 'lomba',
    organizer: 'Asosiasi Sistem Informasi Indonesia',
    summary:
      'Lomba perencanaan bisnis digital berbasis sistem informasi untuk UMKM daerah dengan fokus keberlanjutan ekonomi.',
    description:
      'Peserta menyusun proposal model bisnis lengkap dengan rancangan arsitektur sistem informasi dan proyeksi finansial 3 tahun.',
    deadline: '2027-01-18T23:59:00+07:00',
    is_upcoming: false,
    location: 'Daring',
    fee: 'Rp50.000 / tim',
    benefits: [
      'Pendanaan inkubasi bagi 3 tim terbaik',
      'Sertifikat nasional terakreditasi',
      'Umpan balik tertulis dari dewan juri',
    ],
    registration_url: 'https://forms.gle/bpsi-nasional-2026',
    poster_url: '/images/tarts-stage.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o5',
    slug: 'magang-frontend-engineer-nusakarya',
    title: 'Magang Frontend Engineer (React & TypeScript)',
    type: 'magang',
    organizer: 'Studio Digital Nusakarya',
    summary:
      'Kesempatan magang paruh waktu 20 jam/minggu membangun antarmuka web modern untuk mahasiswa aktif Yogyakarta.',
    description:
      'Kandidat akan bekerja bersama tim engineering untuk membangun komponen UI yang aksesibel, responsif, dan teruji menggunakan React serta Tailwind CSS.',
    deadline: '2027-01-22T23:59:00+07:00',
    is_upcoming: false,
    location: 'Daring / Sleman, Yogyakarta',
    fee: 'Dibayar (Uang Saku)',
    benefits: [
      'Jam kerja fleksibel menyesuaikan jadwal kuliah',
      'Code review rutin dari Senior Frontend Engineer',
      'Kesempatan kontrak kerja setelah lulus',
    ],
    registration_url: 'https://forms.gle/nusakarya-fe-2026',
    poster_url: '/images/workshop-uiux.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o6',
    slug: 'beasiswa-riset-magang-cloud',
    title: 'Beasiswa Riset & Magang Cloud Infrastructure',
    type: 'magang',
    organizer: 'CloudOne Academy Indonesia',
    summary:
      'Pelatihan intensif dan magang proyek infrastruktur cloud beserta voucher ujian sertifikasi industri.',
    description:
      'Program pembinaan mahasiswa teknologi informasi untuk memahami arsitektur kontainer, CI/CD, dan pemantauan layanan cloud. Pendaftaran akan segera dibuka.',
    deadline: '2027-02-01T23:59:00+07:00',
    is_upcoming: true,
    location: 'Daring',
    fee: 'Gratis (Beasiswa Penuh)',
    benefits: [
      'Voucher ujian sertifikasi cloud senilai Rp2.500.000',
      'Akses laboratorium cloud sandbox selama 6 bulan',
      'Proyek portofolio bersama mentor industri',
    ],
    registration_url: 'https://forms.gle/cloudone-2026',
    poster_url: '/images/tarts-stage.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o7',
    slug: 'hackathon-smart-campus-yogyakarta',
    title: 'Hackathon Smart Campus Yogyakarta',
    type: 'lomba',
    organizer: 'Konsorsium Kampus DIY',
    summary:
      'Kompetisi pengembangan purwarupa aplikasi kampus pintar selama 36 jam non-stop di Auditorium Kampus 3.',
    description:
      'Pendaftaran gelombang sebelumnya telah ditutup dan sedang memasuki tahap penjurian karya finalis.',
    deadline: '2026-12-01T23:59:00+07:00',
    is_upcoming: false,
    location: 'Yogyakarta',
    fee: 'Gratis',
    benefits: ['Total hadiah Rp15.000.000', 'Akses API kampus terbuka'],
    registration_url: 'https://forms.gle/smart-campus-diy',
    poster_url: '/images/tarts-stage.jpg',
    pinned: false,
    is_published: true,
  },
  {
    id: 'o8',
    slug: 'oprec-asisten-lab-si',
    title: 'Open Recruitment Asisten Laboratorium Sistem Informasi',
    type: 'open_recruitment',
    organizer: 'Laboratorium SI FTI UAJY',
    summary:
      'Seleksi asisten praktikum Pemrograman Web, Basis Data, dan Rekayasa Perangkat Lunak semester gasal.',
    description:
      'Proses seleksi administrasi dan micro-teaching untuk periode ini telah selesai dilaksanakan.',
    deadline: '2026-11-20T23:59:00+07:00',
    is_upcoming: false,
    location: 'Lab SI Kampus 3 UAJY',
    fee: 'Gratis',
    benefits: ['Honorarium asisten praktikum', 'Sertifikat pengalaman mengajar'],
    registration_url: 'https://forms.gle/aslab-si-uajy',
    poster_url: '/images/workshop-uiux.jpg',
    pinned: false,
    is_published: true,
  },
];

export const FALLBACK_EVENTS: EventItem[] = [
  {
    id: 'e1',
    slug: 't-arts-4',
    title: 'Technology Art Summit (T-ArtS) 4.0',
    tagline: 'Kompetisi Teknologi, Desain, dan Inovasi Digital Tingkat Nasional',
    category: 'Kompetisi',
    summary:
      'Rangkaian lomba T-ArtS 4.0 hingga Februari 2027, digarap bersama Dies Natalis SI & HIMSI dalam satu kepanitiaan terpadu.',
    description:
      'Technology Art Summit (T-ArtS) 4.0 adalah ajang tahunan unggulan HIMSI UAJY yang mempertemukan talenta muda teknologi dan desain kreatif. Open recruitment panitia sudah selesai dan saat ini panitia terpadu bersama Dies Natalis SI & HIMSI memasuki tahap persiapan serta pelaksanaan rangkaian lomba hingga Februari 2027.',
    start_date: '2026-12-01',
    end_date: '2027-02-28',
    date_label: 'Rangkaian Lomba hingga Februari 2027',
    location: 'Auditorium Kampus 3 Gedung Bonaventura UAJY & Daring',
    audience: 'Siswa SMA/SMK Sederajat & Mahasiswa Aktif Nasional',
    poster_url: '/images/tarts-stage.jpg',
    guidebook_url: null,
    registration_url: null,
    album_url: null,
    note: 'Satu kepanitiaan terpadu bersama Dies Natalis SI & HIMSI',
    is_featured: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'e2',
    slug: 'dies-natalis-si-himsi',
    title: 'Dies Natalis SI & HIMSI',
    tagline: 'Perayaan Kebersamaan Keluarga Besar Sistem Informasi UAJY',
    category: 'Internal',
    summary:
      'Rangkaian puncak Dies Natalis SI & HIMSI pada Maret 2027, digarap bersama T-ArtS 4.0 dalam satu kepanitiaan terpadu.',
    description:
      'Dies Natalis SI & HIMSI adalah momentum tahunan untuk merayakan perjalanan Program Studi Sistem Informasi UAJY sekaligus mempererat jejaring mahasiswa aktif, dosen, dan alumni. Acara ini merupakan rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan terpadu. Open recruitment panitia sudah selesai dan saat ini tahap persiapan menuju puncak acara pada Maret 2027.',
    start_date: '2026-12-01',
    end_date: '2027-03-31',
    date_label: 'Maret 2027',
    location: 'Kampus 3 Gedung Bonaventura UAJY',
    audience: 'Mahasiswa Aktif, Dosen, dan Alumni SI UAJY',
    poster_url: '/images/workshop-uiux.jpg',
    guidebook_url: null,
    registration_url: null,
    album_url: null,
    note: 'Rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan',
    is_featured: true,
    is_published: true,
    sort_order: 2,
  },
  {
    id: 'e3',
    slug: 'innovation-week-7',
    title: 'Innovation Week (I-Week) #7',
    tagline: 'Ajang Inovasi dan Kompetisi Tahunan HIMSI UAJY',
    category: 'Kompetisi',
    summary: 'Edisi ke-7 ajang inovasi dan kompetisi tahunan HIMSI UAJY.',
    description:
      'Innovation Week (I-Week) #7 merupakan edisi ke-7 ajang inovasi dan kompetisi tahunan HIMSI UAJY. Jadwal pelaksanaan masih menyesuaikan dan akan diumumkan melalui kanal resmi HIMSI UAJY.',
    start_date: '2027-12-31',
    end_date: null,
    date_label: 'Menyesuaikan · 2027',
    location: 'Kampus 3 Gedung Bonaventura UAJY',
    audience: 'Mahasiswa Sistem Informasi UAJY',
    poster_url: '/images/workshop-uiux.jpg',
    guidebook_url: null,
    registration_url: null,
    album_url: null,
    note: '',
    is_featured: false,
    is_published: true,
    sort_order: 3,
  },
];

export const FALLBACK_EVENT_DETAILS: EventDetail[] = [
  {
    ...FALLBACK_EVENTS[0]!,
    branches: [],
    timeline: [
      { id: 't1', event_id: 'e1', step_label: '01', title: 'Open Recruitment Panitia', date_range: 'Selesai / Ditutup', description: 'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup.', sort_order: 1 },
      { id: 't2', event_id: 'e1', step_label: '02', title: 'Persiapan & Koordinasi Kepanitiaan', date_range: 'Desember 2026 – Januari 2027', description: 'Panitia terpadu menyiapkan rangkaian lomba, acara puncak, dan publikasi.', sort_order: 2 },
      { id: 't3', event_id: 'e1', step_label: '03', title: 'Rangkaian Lomba', date_range: 'Hingga Februari 2027', description: 'Pelaksanaan dan penjurian rangkaian lomba T-ArtS 4.0.', sort_order: 3 },
      { id: 't4', event_id: 'e1', step_label: '04', title: 'Puncak Dies Natalis SI & HIMSI', date_range: 'Maret 2027', description: 'Rangkaian puncak bersama Dies Natalis SI & HIMSI dalam satu kepanitiaan.', sort_order: 4 },
    ],
    faqs: [],
  },
  {
    ...FALLBACK_EVENTS[1]!,
    branches: [],
    timeline: [
      { id: 'd1', event_id: 'e2', step_label: '01', title: 'Open Recruitment Panitia', date_range: 'Selesai / Ditutup', description: 'Pendaftaran panitia Dies Natalis SI & HIMSI yang tergabung dalam kepanitiaan terpadu bersama T-ArtS 4.0 telah ditutup.', sort_order: 1 },
      { id: 'd2', event_id: 'e2', step_label: '02', title: 'Persiapan Kepanitiaan', date_range: 'Desember 2026 – Februari 2027', description: 'Panitia terpadu menyiapkan rangkaian Dies Natalis SI & HIMSI bersama T-ArtS 4.0.', sort_order: 2 },
      { id: 'd3', event_id: 'e2', step_label: '03', title: 'Puncak Dies Natalis SI & HIMSI', date_range: 'Maret 2027', description: 'Rangkaian puncak bersama T-ArtS 4.0 dalam satu kepanitiaan.', sort_order: 3 },
    ],
    faqs: [],
  },
  {
    ...FALLBACK_EVENTS[2]!,
    branches: [],
    timeline: [],
    faqs: [],
  },
];

export const FALLBACK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    slug: 'tim-si-uajy-juara-1-uiux-competition-2026',
    title: 'Tim Mahasiswa SI UAJY Raih Juara 1 Nasional UI/UX Competition 2026',
    category: 'Prestasi',
    excerpt:
      'Mengusung inovasi aksesibilitas layanan transportasi publik bagi penyandang disabilitas netra, tim "Aksara UI" dari SI UAJY mengungguli 140 tim peserta nasional.',
    body: 'Tim mahasiswa Program Studi Sistem Informasi Universitas Atma Jaya Yogyakarta yang tergabung dalam kelompok Aksara UI berhasil meraih Juara 1 pada ajang Nasional UI/UX Competition 2026 di Surabaya.\n\nKarya yang diusung berupa aplikasi pendamping navigasi halte berbasis umpan balik haptik dan panduan suara kontekstual. Sebelum tahap final, tim melakukan pengujian langsung bersama komunitas tunanetra di Yogyakarta untuk memvalidasi alur navigasi.\n\nKetua HIMSI UAJY periode 2026/2027 menyampaikan bahwa capaian ini menjadi dorongan bagi mahasiswa SI lainnya untuk aktif mengikuti inkubasi dan klinik desain yang rutin difasilitasi oleh Divisi PSDM.',
    cover_url: '/images/tarts-stage.jpg',
    album_url: 'https://drive.google.com/drive/folders/album-uiux-competition-2026',
    author: 'Divisi KOMINFO HIMSI',
    is_published: true,
    published_at: '2026-12-15T10:00:00+07:00',
  },
  {
    id: 'n2',
    slug: 'himsi-uajy-luncurkan-kabinet-red-warriors',
    title: 'HIMSI UAJY Resmi Luncurkan Kabinet Red Warriors Periode 2026/2027',
    category: 'Rilis Pers',
    excerpt:
      'Pelantikan 42 pengurus baru menandai dimulainya program kerja berbasis kolaborasi industri, riset mahasiswa, dan pengabdian masyarakat digital.',
    body: 'Sebanyak 42 mahasiswa resmi dilantik sebagai pengurus Himpunan Mahasiswa Sistem Informasi (HIMSI) UAJY periode 2026/2027 di Ruang Seminar Gedung Bonaventura.\n\nKabinet Red Warriors memfokuskan empat pilar gerak utama: penguatan kompetensi teknis mahasiswa, transparansi informasi akademik satu pintu, pengabdian UMKM berbasis sistem informasi, serta perluasan kemitraan nasional.',
    cover_url: '/images/workshop-uiux.jpg',
    album_url: 'https://drive.google.com/drive/folders/album-pelantikan-2026',
    author: 'Pengurus Harian HIMSI',
    is_published: true,
    published_at: '2026-12-08T10:00:00+07:00',
  },
  {
    id: 'n3',
    slug: 'rangkuman-si-tech-clinic-portofolio-magang',
    title: 'Rangkuman SI Tech Clinic: Persiapan Portofolio Magang Sebelum Semester 6',
    category: 'Akademik',
    excerpt:
      'Catatan penting dari sesi bedah CV dan studi kasus bersama alumni Sistem Informasi yang kini berkarier sebagai Product Manager dan System Analyst.',
    body: 'Menyusun portofolio tidak selalu harus menunggu proyek berskala besar. Studi kasus tugas kuliah yang didokumentasikan dengan alur masalah, solusi, dan dampak terukur sudah menjadi nilai tambah kuat saat melamar magang.\n\nMateri presentasi dan rekaman sesi tanya jawab dapat diakses mahasiswa melalui tautan arsip akademik yang tersedia di portal HIMSI UAJY.',
    cover_url: '/images/workshop-uiux.jpg',
    album_url: 'https://youtube.com/@himsiuajy7005',
    author: 'Divisi PSDM HIMSI',
    is_published: true,
    published_at: '2026-12-01T10:00:00+07:00',
  },
  {
    id: 'n4',
    slug: 'pre-order-korsa-merchandise-2026-2027',
    title: 'Pre-Order Korsa & Merchandise Resmi HIMSI Kabinet 2026/2027 Dibuka',
    category: 'Kegiatan',
    excerpt:
      'Divisi Usaha Dana merilis koleksi Korsa resmi berbahan American Drill premium serta lanyard edisi kabinet baru untuk seluruh mahasiswa SI.',
    body: 'Pemesanan gelombang pertama dibuka hingga akhir bulan ini melalui formulir resmi yang terhubung pada halaman Kontak & Merchandise.\n\nSeluruh hasil pengelolaan dana usaha dikembalikan untuk mendukung operasional kegiatan kemahasiswaan dan subsidi delegasi lomba mahasiswa SI UAJY.',
    cover_url: '/images/merch-himsi.jpg',
    album_url: null,
    author: 'Divisi USDA HIMSI',
    is_published: true,
    published_at: '2026-11-25T10:00:00+07:00',
  },
];

export const FALLBACK_GALLERIES: Gallery[] = [
  { id: 'g1', title: 'Pelantikan Pengurus HIMSI 2026/2027', description: 'Dokumentasi pelantikan Kabinet Red Warriors.', platform: 'Google Drive', external_url: 'https://drive.google.com/drive/folders/pelantikan-himsi-2026', cover_url: '/images/tarts-stage.jpg', event_date: '2026-12-08', photo_count: '84 Foto', is_published: true, sort_order: 1 },
  { id: 'g2', title: 'SI Tech Clinic: API & Testing', description: 'Album kegiatan lokakarya teknis bersama alumni.', platform: 'Google Drive', external_url: 'https://drive.google.com/drive/folders/tech-clinic-2026', cover_url: '/images/workshop-uiux.jpg', event_date: '2026-11-28', photo_count: '52 Foto', is_published: true, sort_order: 2 },
  { id: 'g3', title: 'Aftermovie T-ArtS Edisi Sebelumnya', description: 'Video dokumentasi T-ArtS di kanal YouTube resmi.', platform: 'YouTube', external_url: 'https://youtube.com/@himsiuajy7005', cover_url: '/images/tarts-stage.jpg', event_date: '2026-03-14', photo_count: 'Video 4K', is_published: true, sort_order: 3 },
];

export const FALLBACK_MEMBERS: Member[] = [
  // Pengurus Harian
  { id: 'm1', name: 'Jeremy Brian Loodwiyk Tasiam', position: 'Ketua', division: 'PH', batch: 'SI 2025', photo_url: '/images/pengurus/jeremy-brian-loodwiyk-tasiam.webp', instagram_url: null, sort_order: 1, is_active: true },
  { id: 'm2', name: 'Hugo Bayu Wijaksara', position: 'Wakil Ketua', division: 'PH', batch: 'SI 2025', photo_url: '/images/pengurus/hugo-bayu-wijaksara.webp', instagram_url: null, sort_order: 2, is_active: true },
  { id: 'm3', name: 'Stephanie Juliana', position: 'Bendahara', division: 'PH', batch: 'SI 2025', photo_url: '/images/pengurus/stephanie-juliana.webp', instagram_url: null, sort_order: 3, is_active: true },
  { id: 'm4', name: 'Gabrelia Indry Putri Ririhena', position: 'Sekretaris', division: 'PH', batch: 'SI 2025', photo_url: '/images/pengurus/gabrelia-indry-putri-ririhena.webp', instagram_url: null, sort_order: 4, is_active: true },
  // Sosial dan Hubungan Masyarakat
  { id: 'm5', name: 'Rossa Imanuela', position: 'Koordinator', division: 'SOSHUM', batch: 'SI 2025', photo_url: '/images/pengurus/rossa-imanuela.webp', instagram_url: null, sort_order: 5, is_active: true },
  { id: 'm6', name: 'Cristi Vanesia br Surbakti', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2025', photo_url: '/images/pengurus/cristi-vanesia-br-surbakti.webp', instagram_url: null, sort_order: 6, is_active: true },
  { id: 'm7', name: 'I Putu Agus Rian Adriana', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2025', photo_url: '/images/pengurus/i-putu-agus-rian-adriana.webp', instagram_url: null, sort_order: 7, is_active: true },
  { id: 'm8', name: 'Caesar Filbert', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2026', photo_url: '/images/pengurus/caesar-filbert.webp', instagram_url: null, sort_order: 8, is_active: true },
  { id: 'm9', name: 'Ni Nyoman Anggraini', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2026', photo_url: '/images/pengurus/ni-nyoman-anggraini.webp', instagram_url: null, sort_order: 9, is_active: true },
  { id: 'm10', name: 'Indah Aulia', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2026', photo_url: '/images/pengurus/indah-aulia.webp', instagram_url: null, sort_order: 10, is_active: true },
  { id: 'm11', name: 'Resmita Egry Simbolon', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2026', photo_url: '/images/pengurus/resmita-egry-simbolon.webp', instagram_url: null, sort_order: 11, is_active: true },
  { id: 'm12', name: 'Jeremy Christopher Lie', position: 'Anggota', division: 'SOSHUM', batch: 'SI 2026', photo_url: '/images/pengurus/jeremy-christopher-lie.webp', instagram_url: null, sort_order: 12, is_active: true },
  // Pengembangan Sumber Daya Manusia
  { id: 'm13', name: 'Modesty Marsiana Pardosi', position: 'Koordinator', division: 'PSDM', batch: 'SI 2025', photo_url: '/images/pengurus/modesty-marsiana-pardosi.webp', instagram_url: null, sort_order: 13, is_active: true },
  { id: 'm14', name: 'Hildegardis Sagrada', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/hildegardis-sagrada.webp', instagram_url: null, sort_order: 14, is_active: true },
  { id: 'm15', name: 'Jovanda Ginting', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/jovanda-ginting.webp', instagram_url: null, sort_order: 15, is_active: true },
  { id: 'm16', name: 'Maria Meliana Cantika Sukmarina', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/maria-meliana-cantika-sukmarina.webp', instagram_url: null, sort_order: 16, is_active: true },
  { id: 'm17', name: 'Anggi Lyou Jill Lo', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/anggi-lyou-jill-lo.webp', instagram_url: null, sort_order: 17, is_active: true },
  { id: 'm18', name: 'Angela Clauina', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/angela-clauina.webp', instagram_url: null, sort_order: 18, is_active: true },
  { id: 'm19', name: 'Albertine Angeliani Trivita', position: 'Anggota', division: 'PSDM', batch: 'SI 2026', photo_url: '/images/pengurus/albertine-angeliani-trivita.webp', instagram_url: null, sort_order: 19, is_active: true },
  // Komunikasi dan Informasi
  { id: 'm20', name: 'Rivan Prima Setiawan', position: 'Koordinator', division: 'KOMINFO', batch: 'SI 2025', photo_url: '/images/pengurus/rivan-prima-setiawan.webp', instagram_url: null, sort_order: 20, is_active: true },
  { id: 'm21', name: 'Renjy Fiola', position: 'Anggota', division: 'KOMINFO', batch: 'SI 2026', photo_url: '/images/pengurus/renjy-fiola.webp', instagram_url: null, sort_order: 21, is_active: true },
  { id: 'm22', name: 'Toni Wang', position: 'Anggota', division: 'KOMINFO', batch: 'SI 2026', photo_url: '/images/pengurus/toni-wang.webp', instagram_url: null, sort_order: 22, is_active: true },
  { id: 'm23', name: 'Mario Gamaliel', position: 'Anggota', division: 'KOMINFO', batch: 'SI 2026', photo_url: '/images/pengurus/mario-gamaliel.webp', instagram_url: null, sort_order: 23, is_active: true },
  { id: 'm24', name: 'Agnes Elysia Gunawan', position: 'Anggota', division: 'KOMINFO', batch: 'SI 2026', photo_url: '/images/pengurus/agnes-elysia-gunawan.webp', instagram_url: null, sort_order: 24, is_active: true },
  // Usaha Dana
  { id: 'm25', name: 'Nathania Sherin Jean Pabara', position: 'Koordinator', division: 'USDA', batch: 'SI 2025', photo_url: '/images/pengurus/nathania-sherin-jean-pabara.webp', instagram_url: null, sort_order: 25, is_active: true },
  { id: 'm26', name: 'Gemma Istiqomah', position: 'Anggota', division: 'USDA', batch: 'SI 2025', photo_url: '/images/pengurus/gemma-istiqomah.webp', instagram_url: null, sort_order: 26, is_active: true },
  { id: 'm27', name: 'Basilius Mispogasa May Axell Dunawan', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/basilius-mispogasa-may-axell-dunawan.webp', instagram_url: null, sort_order: 27, is_active: true },
  { id: 'm28', name: 'Joseph Alexander Pratama', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/joseph-alexander-pratama.webp', instagram_url: null, sort_order: 28, is_active: true },
  { id: 'm29', name: 'Jocelyn Pangestu', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/jocelyn-pangestu.webp', instagram_url: null, sort_order: 29, is_active: true },
  { id: 'm30', name: 'Kenny Wijaya', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/kenny-wijaya.webp', instagram_url: null, sort_order: 30, is_active: true },
  { id: 'm31', name: 'Relita Br Sembiring', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/relita-br-sembiring.webp', instagram_url: null, sort_order: 31, is_active: true },
  { id: 'm32', name: 'Jocelyn Yennifer Hiu', position: 'Anggota', division: 'USDA', batch: 'SI 2026', photo_url: '/images/pengurus/jocelyn-yennifer-hiu.webp', instagram_url: null, sort_order: 32, is_active: true },
];

export const FALLBACK_MERCHANDISE: MerchandiseItem[] = [
  { id: 'mc1', name: 'Korsa Resmi HIMSI UAJY 2026/2027', description: 'Bahan American Drill maroon eksklusif dengan bordir emblem HIMSI dan nama jurusan di lengan.', price: 165000, sizes: ['S', 'M', 'L', 'XL', 'XXL'], size_guide: 'Ukuran given: S (lingkar dada 96 cm), M (100 cm), L (104 cm), XL (108 cm), XXL (112 cm).', po_open: true, po_coming_soon: false, order_url: 'https://forms.gle/po-korsa-himsi-2026', image_url: '/images/merch-himsi.jpg', is_published: true, sort_order: 1 },
  { id: 'mc2', name: 'Lanyard & Card Holder Kabinet Red Warriors', description: 'Tali tisu lembut cetak dua sisi lengkap dengan kait logam dan tempat KTM transparan.', price: 35000, sizes: [], size_guide: '', po_open: true, po_coming_soon: false, order_url: 'https://wa.me/6281227004105?text=Halo%20USDA%20HIMSI,%20saya%20ingin%20pesan%20Lanyard', image_url: '/images/merch-himsi.jpg', is_published: true, sort_order: 2 },
  { id: 'mc3', name: 'Totebag Kanvas "System Thinker" Edisi Terbatas', description: 'Kanvas tebal 12oz muat laptop 15 inci dengan saku dalam dan ritsleting penutup.', price: 65000, sizes: [], size_guide: '', po_open: false, po_coming_soon: true, order_url: 'https://forms.gle/po-totebag-himsi', image_url: '/images/merch-himsi.jpg', is_published: true, sort_order: 3 },
];

export const FALLBACK_EXAMS: ExamSchedule[] = [
  { id: 'ex1', exam_type: 'UTS', course_code: 'SI301', course_name: 'Pemrograman Web Lanjut', class_name: 'A', day: 'Senin', exam_date: '2027-01-12', start_time: '08:00:00', end_time: '09:40:00', room: 'Lab SI 1 (R. 3312)', npm_start: 241712001, npm_end: 241712045, lecturer: 'Y. Sigit Purnomo, S.T., M.Kom.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex2', exam_type: 'UTS', course_code: 'SI301', course_name: 'Pemrograman Web Lanjut', class_name: 'B', day: 'Senin', exam_date: '2027-01-12', start_time: '10:00:00', end_time: '11:40:00', room: 'Lab SI 2 (R. 3314)', npm_start: 241712046, npm_end: 241712090, lecturer: 'Y. Sigit Purnomo, S.T., M.Kom.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex3', exam_type: 'UTS', course_code: 'SI204', course_name: 'Basis Data Terdistribusi', class_name: 'A', day: 'Selasa', exam_date: '2027-01-13', start_time: '08:00:00', end_time: '09:40:00', room: 'R. 3405 (Ged. Bonaventura)', npm_start: 251713001, npm_end: 251713042, lecturer: 'Clara Hetty Primasari, S.T., M.Cs.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex4', exam_type: 'UTS', course_code: 'SI308', course_name: 'Rekayasa Perangkat Lunak', class_name: 'C', day: 'Rabu', exam_date: '2027-01-14', start_time: '13:00:00', end_time: '14:40:00', room: 'R. 3402 (Ged. Bonaventura)', npm_start: 241712091, npm_end: 241712132, lecturer: 'A. Djoko Budiyanto, Dr., Ir., M.Eng.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex5', exam_type: 'UTS', course_code: 'SI402', course_name: 'Sistem Enterprise & ERP', class_name: 'A', day: 'Kamis', exam_date: '2027-01-15', start_time: '10:00:00', end_time: '11:40:00', room: 'Lab Enterprise (R. 3318)', npm_start: 231711001, npm_end: 231711048, lecturer: 'P. Yudi Dwi Arliyanto, S.T., M.T.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex6', exam_type: 'UTS', course_code: 'SI312', course_name: 'Keamanan Informasi & Audit TI', class_name: 'B', day: 'Jumat', exam_date: '2027-01-16', start_time: '08:00:00', end_time: '09:40:00', room: 'R. 3408 (Ged. Bonaventura)', npm_start: 241712046, npm_end: 241712090, lecturer: 'B. Yudiarto, S.Kom., M.Sc.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex7', exam_type: 'UAS', course_code: 'SI301', course_name: 'Pemrograman Web Lanjut', class_name: 'A', day: 'Senin', exam_date: '2027-03-15', start_time: '08:00:00', end_time: '10:00:00', room: 'Lab SI 1 (R. 3312)', npm_start: 241712001, npm_end: 241712045, lecturer: 'Y. Sigit Purnomo, S.T., M.Kom.', semester: 'Genap 2026/2027', is_published: true },
  { id: 'ex8', exam_type: 'UAS', course_code: 'SI405', course_name: 'Manajemen Proyek Teknologi Informasi', class_name: 'B', day: 'Rabu', exam_date: '2027-03-17', start_time: '13:00:00', end_time: '15:00:00', room: 'R. 3401 (Ged. Bonaventura)', npm_start: 231711049, npm_end: 231711095, lecturer: 'S. Widiastuti, S.T., M.Kom.', semester: 'Genap 2026/2027', is_published: true },
];

export const FALLBACK_LINKS: ImportantLink[] = [
  { id: 'l1', title: 'Kalender Akademik UAJY 2026/2027', description: 'Jadwal perkuliahan, masa KRS, UTS, UAS, dan libur akademik resmi universitas.', url: 'https://www.uajy.ac.id', category: 'Kalender', sort_order: 1, is_published: true },
  { id: 'l2', title: 'Template Proposal Skripsi & KP Prodi SI', description: 'Format dokumen Word/LaTeX resmi Program Studi Sistem Informasi FTI UAJY.', url: 'https://fti.uajy.ac.id', category: 'Dokumen', sort_order: 2, is_published: true },
  { id: 'l3', title: 'Panduan Konversi SKS MBKM & Magang', description: 'Alur pengajuan persetujuan dosen pembimbing akademik dan pelaporan akhir.', url: 'https://fti.uajy.ac.id', category: 'Panduan', sort_order: 3, is_published: true },
  { id: 'l4', title: 'Portal SITUS & Presensi Mahasiswa', description: 'Akses kartu rencana studi, transkrip nilai sementara, dan tagihan administrasi.', url: 'https://situs.uajy.ac.id', category: 'Sistem', sort_order: 4, is_published: true },
];
