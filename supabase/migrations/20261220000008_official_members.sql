-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 8: Daftar pengurus resmi
-- Sumber: "Daftar Pengurus Amggota/Daftar Anggota Kepengurusan HIMSI.xlsx"
-- sheet "2627" (32 pengurus aktif kabinet 2026/2027).
-- Menghapus 8 data contoh lama, lalu memuat 32 pengurus resmi.
-- Aman dijalankan berulang kali.
-- =====================================================================

delete from public.members
where name in (
  'Rafael Aditya Pratama',
  'Nadia Kusuma Wardani',
  'Clara Sinta Dewi',
  'Bagas Mahendra Putra',
  'Kevin Natanael Wijaya',
  'Aulia Rahmawati',
  'Dimas Arya Nugroho',
  'Felicia Tanoto'
);

insert into public.members (name, position, division, batch, photo_url, sort_order, is_active)
values
  -- Pengurus Harian
  ('Jeremy Brian Loodwiyk Tasiam', 'Ketua', 'PH', 'SI 2025', null, 1, true),
  ('Hugo Bayu Wijaksara', 'Wakil Ketua', 'PH', 'SI 2025', null, 2, true),
  ('Stephanie Juliana', 'Bendahara', 'PH', 'SI 2025', null, 3, true),
  ('Gabrelia Indry Putri Ririhena', 'Sekretaris', 'PH', 'SI 2025', null, 4, true),
  -- Sosial dan Hubungan Masyarakat
  ('Rossa Imanuela', 'Koordinator', 'SOSHUM', 'SI 2025', null, 5, true),
  ('Cristi Vanesia br Surbakti', 'Anggota', 'SOSHUM', 'SI 2025', null, 6, true),
  ('I Putu Agus Rian Adriana', 'Anggota', 'SOSHUM', 'SI 2025', null, 7, true),
  ('Caesar Filbert', 'Anggota', 'SOSHUM', 'SI 2026', null, 8, true),
  ('Ni Nyoman Anggraini', 'Anggota', 'SOSHUM', 'SI 2026', null, 9, true),
  ('Indah Aulia', 'Anggota', 'SOSHUM', 'SI 2026', null, 10, true),
  ('Resmita Egry Simbolon', 'Anggota', 'SOSHUM', 'SI 2026', null, 11, true),
  ('Jeremy Christopher Lie', 'Anggota', 'SOSHUM', 'SI 2026', null, 12, true),
  -- Pengembangan Sumber Daya Manusia
  ('Modesty Marsiana Pardosi', 'Koordinator', 'PSDM', 'SI 2025', null, 13, true),
  ('Hildegardis Sagrada', 'Anggota', 'PSDM', 'SI 2026', null, 14, true),
  ('Jovanda Ginting', 'Anggota', 'PSDM', 'SI 2026', null, 15, true),
  ('Maria Meliana Cantika Sukmarina', 'Anggota', 'PSDM', 'SI 2026', null, 16, true),
  ('Anggi Lyou Jill Lo', 'Anggota', 'PSDM', 'SI 2026', null, 17, true),
  ('Angela Clauina', 'Anggota', 'PSDM', 'SI 2026', null, 18, true),
  ('Albertine Angeliani Trivita', 'Anggota', 'PSDM', 'SI 2026', null, 19, true),
  -- Komunikasi dan Informasi
  ('Rivan Prima Setiawan', 'Koordinator', 'KOMINFO', 'SI 2025', null, 20, true),
  ('Renjy Fiola', 'Anggota', 'KOMINFO', 'SI 2026', null, 21, true),
  ('Toni Wang', 'Anggota', 'KOMINFO', 'SI 2026', null, 22, true),
  ('Mario Gamaliel', 'Anggota', 'KOMINFO', 'SI 2026', null, 23, true),
  ('Agnes Elysia Gunawan', 'Anggota', 'KOMINFO', 'SI 2026', null, 24, true),
  -- Usaha Dana
  ('Nathania Sherin Jean Pabara', 'Koordinator', 'USDA', 'SI 2025', null, 25, true),
  ('Gemma Istiqomah', 'Anggota', 'USDA', 'SI 2025', null, 26, true),
  ('Basilius Mispogasa May Axell Dunawan', 'Anggota', 'USDA', 'SI 2026', null, 27, true),
  ('Joseph Alexander Pratama', 'Anggota', 'USDA', 'SI 2026', null, 28, true),
  ('Jocelyn Pangestu', 'Anggota', 'USDA', 'SI 2026', null, 29, true),
  ('Kenny Wijaya', 'Anggota', 'USDA', 'SI 2026', null, 30, true),
  ('Relita Br Sembiring', 'Anggota', 'USDA', 'SI 2026', null, 31, true),
  ('Jocelyn Yennifer Hiu', 'Anggota', 'USDA', 'SI 2026', null, 32, true)
on conflict (name, division) do update set
  position = excluded.position,
  batch = excluded.batch,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;
