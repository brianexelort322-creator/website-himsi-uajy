-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 10: Foto resmi pengurus
-- Sumber: folder "Foto Pengurus/Foto Pengurus/Foto Formal Kepengurusan
-- HIMSI 26_27" (versi webp), disalin ke /public/images/pengurus/.
-- Hanya mengisi baris yang belum memiliki foto (photo_url kosong).
-- Aman dijalankan berulang kali.
-- =====================================================================

update public.members as m
set photo_url = v.photo_url
from (values
  ('Jeremy Brian Loodwiyk Tasiam', 'PH', '/images/pengurus/jeremy-brian-loodwiyk-tasiam.webp'),
  ('Hugo Bayu Wijaksara', 'PH', '/images/pengurus/hugo-bayu-wijaksara.webp'),
  ('Stephanie Juliana', 'PH', '/images/pengurus/stephanie-juliana.webp'),
  ('Gabrelia Indry Putri Ririhena', 'PH', '/images/pengurus/gabrelia-indry-putri-ririhena.webp'),
  ('Rossa Imanuela', 'SOSHUM', '/images/pengurus/rossa-imanuela.webp'),
  ('Cristi Vanesia br Surbakti', 'SOSHUM', '/images/pengurus/cristi-vanesia-br-surbakti.webp'),
  ('I Putu Agus Rian Adriana', 'SOSHUM', '/images/pengurus/i-putu-agus-rian-adriana.webp'),
  ('Caesar Filbert', 'SOSHUM', '/images/pengurus/caesar-filbert.webp'),
  ('Ni Nyoman Anggraini', 'SOSHUM', '/images/pengurus/ni-nyoman-anggraini.webp'),
  ('Indah Aulia', 'SOSHUM', '/images/pengurus/indah-aulia.webp'),
  ('Resmita Egry Simbolon', 'SOSHUM', '/images/pengurus/resmita-egry-simbolon.webp'),
  ('Jeremy Christopher Lie', 'SOSHUM', '/images/pengurus/jeremy-christopher-lie.webp'),
  ('Modesty Marsiana Pardosi', 'PSDM', '/images/pengurus/modesty-marsiana-pardosi.webp'),
  ('Hildegardis Sagrada', 'PSDM', '/images/pengurus/hildegardis-sagrada.webp'),
  ('Jovanda Ginting', 'PSDM', '/images/pengurus/jovanda-ginting.webp'),
  ('Maria Meliana Cantika Sukmarina', 'PSDM', '/images/pengurus/maria-meliana-cantika-sukmarina.webp'),
  ('Anggi Lyou Jill Lo', 'PSDM', '/images/pengurus/anggi-lyou-jill-lo.webp'),
  ('Angela Clauina', 'PSDM', '/images/pengurus/angela-clauina.webp'),
  ('Albertine Angeliani Trivita', 'PSDM', '/images/pengurus/albertine-angeliani-trivita.webp'),
  ('Rivan Prima Setiawan', 'KOMINFO', '/images/pengurus/rivan-prima-setiawan.webp'),
  ('Renjy Fiola', 'KOMINFO', '/images/pengurus/renjy-fiola.webp'),
  ('Toni Wang', 'KOMINFO', '/images/pengurus/toni-wang.webp'),
  ('Mario Gamaliel', 'KOMINFO', '/images/pengurus/mario-gamaliel.webp'),
  ('Agnes Elysia Gunawan', 'KOMINFO', '/images/pengurus/agnes-elysia-gunawan.webp'),
  ('Nathania Sherin Jean Pabara', 'USDA', '/images/pengurus/nathania-sherin-jean-pabara.webp'),
  ('Gemma Istiqomah', 'USDA', '/images/pengurus/gemma-istiqomah.webp'),
  ('Basilius Mispogasa May Axell Dunawan', 'USDA', '/images/pengurus/basilius-mispogasa-may-axell-dunawan.webp'),
  ('Joseph Alexander Pratama', 'USDA', '/images/pengurus/joseph-alexander-pratama.webp'),
  ('Jocelyn Pangestu', 'USDA', '/images/pengurus/jocelyn-pangestu.webp'),
  ('Kenny Wijaya', 'USDA', '/images/pengurus/kenny-wijaya.webp'),
  ('Relita Br Sembiring', 'USDA', '/images/pengurus/relita-br-sembiring.webp'),
  ('Jocelyn Yennifer Hiu', 'USDA', '/images/pengurus/jocelyn-yennifer-hiu.webp')
) as v(name, division, photo_url)
where m.name = v.name
  and m.division = v.division
  and (m.photo_url is null or m.photo_url = '');
