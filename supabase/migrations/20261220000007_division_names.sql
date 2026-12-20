-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 7: Nama resmi empat divisi
-- Menyelaraskan nama resmi PSDM, SOSHUM, KOMINFO, dan USDA pada
-- tabel division_contacts.
-- Aman dijalankan berulang kali.
-- =====================================================================

update public.division_contacts
set full_name = case division
  when 'PSDM' then 'Pengembangan Sumber Daya Manusia'
  when 'SOSHUM' then 'Sosial dan Hubungan Masyarakat'
  when 'KOMINFO' then 'Komunikasi dan Informasi'
  when 'USDA' then 'Usaha Dana'
  else full_name
end
where division in ('PSDM', 'SOSHUM', 'KOMINFO', 'USDA');
