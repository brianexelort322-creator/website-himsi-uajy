import CrudManager from '@/components/admin/CrudManager';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { deleteGallery, deleteNews, saveGallery, saveNews } from './actions';

const NEWS_CATEGORIES = ['Kegiatan', 'Prestasi', 'Akademik', 'Rilis Pers'];

const newsColumns: ColumnDef[] = [
  { key: 'title', label: 'Judul' },
  { key: 'category', label: 'Kategori', type: 'badge' },
  { key: 'author', label: 'Penulis' },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
  { key: 'is_featured', label: 'Utama', type: 'boolean', boolLabels: ['Utama', '-'] },
  { key: 'published_at', label: 'Tanggal Terbit', type: 'datetime' },
];

const newsFields: FieldDef[] = [
  { name: 'title', label: 'Judul berita', type: 'text', required: true, full: true, placeholder: 'Contoh: Tim SI UAJY Raih Juara 1 UI/UX Competition 2026' },
  { name: 'slug', label: 'Slug URL', type: 'text', required: true, placeholder: 'tim-si-uajy-juara-1-uiux-2026', hint: 'Dipakai di /berita/slug.' },
  {
    name: 'category',
    label: 'Kategori',
    type: 'select',
    required: true,
    options: NEWS_CATEGORIES.map((category) => ({ value: category, label: category })),
  },
  { name: 'author', label: 'Penulis', type: 'text', placeholder: 'Divisi KOMINFO HIMSI' },
  { name: 'published_at', label: 'Tanggal terbit', type: 'datetime', required: true, hint: 'Waktu setempat (WIB).' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
  {
    name: 'is_featured',
    label: 'Jadikan Artikel Utama (Pin di atas)',
    type: 'switch',
    hint: 'Tampil paling atas di /berita dengan badge Artikel Utama. Hanya satu artikel yang bisa dipin.',
  },
  { name: 'excerpt', label: 'Ringkasan', type: 'textarea', rows: 2, placeholder: 'Ringkasan yang tampil di daftar berita.' },
  { name: 'body', label: 'Isi berita', type: 'textarea', rows: 10, required: true, toolbar: true, hint: 'Pisahkan paragraf dengan baris kosong.' },
  { name: 'cover_url', label: 'Gambar sampul', type: 'image', folder: 'berita', aspectClass: 'aspect-[16/9]' },
  { name: 'album_url', label: 'Tautan album dokumentasi', type: 'url', placeholder: 'https://drive.google.com/...', hint: 'Opsional.' },
];

const galleryColumns: ColumnDef[] = [
  { key: 'title', label: 'Judul album' },
  { key: 'platform', label: 'Platform', type: 'badge' },
  { key: 'event_date', label: 'Tanggal', type: 'date' },
  { key: 'photo_count', label: 'Jumlah' },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const galleryFields: FieldDef[] = [
  { name: 'title', label: 'Judul album', type: 'text', required: true, full: true, placeholder: 'Pelantikan Pengurus HIMSI 2026/2027' },
  {
    name: 'platform',
    label: 'Platform',
    type: 'select',
    required: true,
    options: [
      { value: 'Google Drive', label: 'Google Drive' },
      { value: 'YouTube', label: 'YouTube' },
    ],
  },
  { name: 'external_url', label: 'Tautan album', type: 'url', required: true, placeholder: 'https://drive.google.com/...' },
  { name: 'event_date', label: 'Tanggal kegiatan', type: 'date' },
  { name: 'photo_count', label: 'Jumlah foto/video', type: 'text', placeholder: '84 Foto / Video 4K' },
  { name: 'description', label: 'Deskripsi', type: 'textarea', rows: 2 },
  { name: 'cover_url', label: 'Gambar sampul', type: 'image', folder: 'galeri', aspectClass: 'aspect-[16/9]' },
  { name: 'sort_order', label: 'Urutan tampil', type: 'number' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch' },
];

export default async function Page() {
  await requirePageAccess('berita');
  const [newsRes, galleriesRes] = await Promise.all([
    fetchAdminRows('news', ['published_at', false]),
    fetchAdminRows('galleries', ['sort_order', true]),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <CrudManager
        title="Berita"
        description="Kelola berita dan rilis pers HIMSI UAJY. Berita tayang tampil di halaman Berita dan beranda."
        addLabel="Tambah Berita"
        rows={newsRes.rows}
        columns={newsColumns}
        fields={newsFields}
        defaults={{
          category: 'Kegiatan',
          is_published: true,
          published_at: new Date().toISOString(),
          author: 'Divisi KOMINFO HIMSI',
          is_featured: false,
        }}
        searchKeys={['title', 'slug', 'category', 'author']}
        searchPlaceholder="Cari judul, slug, atau kategori…"
        labelKey="title"
        saveAction={saveNews}
        deleteAction={deleteNews}
        loadError={newsRes.error}
        emptyTitle="Belum ada berita"
        emptyDescription="Tambahkan berita kegiatan, prestasi, atau rilis pers HIMSI."
      />

      <div className="border-t border-border pt-8">
        <CrudManager
          title="Galeri & Album"
          description="Kelola album dokumentasi eksternal (Google Drive/YouTube). Album hanya menyimpan tautan, bukan berkas foto/video."
          asSection
          addLabel="Tambah Album"
          rows={galleriesRes.rows}
          columns={galleryColumns}
          fields={galleryFields}
          defaults={{ platform: 'Google Drive', is_published: true, sort_order: 1 }}
          searchKeys={['title', 'description', 'platform']}
          searchPlaceholder="Cari judul album…"
          labelKey="title"
          saveAction={saveGallery}
          deleteAction={deleteGallery}
          loadError={galleriesRes.error}
          emptyTitle="Belum ada album galeri"
          emptyDescription="Tambahkan tautan album Google Drive atau video YouTube."
        />
      </div>
    </div>
  );
}
