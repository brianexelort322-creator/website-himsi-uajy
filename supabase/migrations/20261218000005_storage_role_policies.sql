-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 5: Policy storage `media` per peran
-- Mengganti policy dari migrasi 3. Setiap peran hanya boleh mengunggah,
-- mengubah, dan menghapus gambar di folder modul yang menjadi aksesnya.
--   super_admin : semua folder
--   kominfo     : hero, banner, logo, berita, galeri
--   soshum      : program-kerja, peluang
--   psdm        : program-kerja, peluang, pengurus
--   usda        : merchandise
-- Baca tetap publik (bucket publik).
-- =====================================================================

-- Hapus policy lama yang mengizinkan semua peran di semua folder
drop policy if exists "media_admin_insert" on storage.objects;
drop policy if exists "media_admin_update" on storage.objects;
drop policy if exists "media_admin_delete" on storage.objects;

-- Unggah sesuai folder modul peran
create policy "media_admin_insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media'
    and (
      public.has_role(array['super_admin'])
      or (
        public.has_role(array['kominfo'])
        and split_part(name, '/', 1) in ('hero', 'banner', 'logo', 'berita', 'galeri')
      )
      or (
        public.has_role(array['soshum'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang')
      )
      or (
        public.has_role(array['psdm'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang', 'pengurus')
      )
      or (
        public.has_role(array['usda'])
        and split_part(name, '/', 1) = 'merchandise'
      )
    )
  );

-- Ubah sesuai folder modul peran (objek lama dan path baru harus diizinkan)
create policy "media_admin_update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'media'
    and (
      public.has_role(array['super_admin'])
      or (
        public.has_role(array['kominfo'])
        and split_part(name, '/', 1) in ('hero', 'banner', 'logo', 'berita', 'galeri')
      )
      or (
        public.has_role(array['soshum'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang')
      )
      or (
        public.has_role(array['psdm'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang', 'pengurus')
      )
      or (
        public.has_role(array['usda'])
        and split_part(name, '/', 1) = 'merchandise'
      )
    )
  )
  with check (
    bucket_id = 'media'
    and (
      public.has_role(array['super_admin'])
      or (
        public.has_role(array['kominfo'])
        and split_part(name, '/', 1) in ('hero', 'banner', 'logo', 'berita', 'galeri')
      )
      or (
        public.has_role(array['soshum'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang')
      )
      or (
        public.has_role(array['psdm'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang', 'pengurus')
      )
      or (
        public.has_role(array['usda'])
        and split_part(name, '/', 1) = 'merchandise'
      )
    )
  );

-- Hapus sesuai folder modul peran
create policy "media_admin_delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'media'
    and (
      public.has_role(array['super_admin'])
      or (
        public.has_role(array['kominfo'])
        and split_part(name, '/', 1) in ('hero', 'banner', 'logo', 'berita', 'galeri')
      )
      or (
        public.has_role(array['soshum'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang')
      )
      or (
        public.has_role(array['psdm'])
        and split_part(name, '/', 1) in ('program-kerja', 'peluang', 'pengurus')
      )
      or (
        public.has_role(array['usda'])
        and split_part(name, '/', 1) = 'merchandise'
      )
    )
  );
