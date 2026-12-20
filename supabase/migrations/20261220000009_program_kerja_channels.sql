-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 9: Program kerja resmi & kanal YouTube
-- - Kolom date_label & note pada tabel events.
-- - Ganti data program kerja contoh dengan 3 program resmi 2026/2027.
-- - Tutup Open Recruitment Panitia (T-ArtS 4.0 & Dies Natalis).
-- - Perbarui tautan YouTube resmi ke @himsiuajy7005.
-- Aman dijalankan berulang kali.
-- =====================================================================

alter table public.events
  add column if not exists date_label text not null default '',
  add column if not exists note text not null default '';

-- Kanal YouTube resmi
update public.site_settings
set youtube_channel = 'HIMSI UAJY Official',
    youtube_url = 'https://youtube.com/@himsiuajy7005'
where id = 1
  and (
    youtube_url is null
    or youtube_url in ('', '#', 'https://youtube.com/@himsiuajy')
  );

update public.news
set album_url = 'https://youtube.com/@himsiuajy7005'
where album_url = 'https://youtube.com/@himsiuajy';

update public.galleries
set external_url = 'https://youtube.com/@himsiuajy7005'
where external_url = 'https://youtube.com/@himsiuajy';

-- Tutup Open Recruitment Panitia (banner beranda & daftar peluang)
update public.site_settings
set show_oprec_banner = false,
    oprec_title = 'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
    oprec_description = 'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
    oprec_deadline = null,
    oprec_cta_label = 'Selesai / Ditutup',
    oprec_cta_url = '#'
where id = 1;

update public.opportunities
set title = 'Open Recruitment Panitia T-ArtS 4.0 & Dies Natalis',
    summary = 'Rekrutmen panitia terpadu untuk Technology Art Summit (T-ArtS) 4.0 dan Dies Natalis SI & HIMSI telah selesai.',
    description = 'Pendaftaran panitia terpadu T-ArtS 4.0 dan Dies Natalis SI & HIMSI telah ditutup. Informasi kepanitiaan selanjutnya diumumkan melalui kanal resmi HIMSI UAJY.',
    deadline = '2026-12-05 23:59:00+07'::timestamptz,
    is_upcoming = false,
    registration_url = '#'
where slug = 'oprec-panitia-tarts-4';

-- Hapus program kerja contoh lama
delete from public.events
where slug in ('dies-natalis-si-21', 'pkm-digitalisasi-umkm', 'si-tech-clinic-api-aman');

-- Program kerja resmi 2026/2027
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
