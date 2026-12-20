-- =====================================================================
-- HIMSI UAJY 2026/2027 — Migrasi 3: Bucket publik `media`
-- Hanya gambar aman (webp, png, jpg, ico). SVG/HTML ditolak.
-- Baca publik; unggah/ubah/hapus hanya pengurus yang login sesuai peran.
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  3145728, -- 3 MB per berkas (gambar sudah dikompres ke ~300 KB di browser)
  array['image/webp', 'image/png', 'image/jpeg', 'image/x-icon']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Baca publik untuk objek di bucket media
drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'media');

-- Unggah oleh pengurus (semua peran admin yang punya akses panel)
drop policy if exists "media_admin_insert" on storage.objects;
create policy "media_admin_insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media'
    and public.has_role(array['super_admin', 'kominfo', 'soshum', 'psdm', 'usda'])
  );

drop policy if exists "media_admin_update" on storage.objects;
create policy "media_admin_update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'media'
    and public.has_role(array['super_admin', 'kominfo', 'soshum', 'psdm', 'usda'])
  )
  with check (
    bucket_id = 'media'
    and public.has_role(array['super_admin', 'kominfo', 'soshum', 'psdm', 'usda'])
  );

drop policy if exists "media_admin_delete" on storage.objects;
create policy "media_admin_delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'media'
    and public.has_role(array['super_admin', 'kominfo', 'soshum', 'psdm', 'usda'])
  );
