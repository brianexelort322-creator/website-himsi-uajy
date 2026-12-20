import CrudManager from '@/components/admin/CrudManager';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { deleteAnnouncement, saveAnnouncement } from './actions';

const columns: ColumnDef[] = [
  { key: 'title', label: 'Judul' },
  { key: 'category', label: 'Kategori', type: 'badge' },
  { key: 'pinned', label: 'Tersemat', type: 'boolean', boolLabels: ['Tersemat', 'Tidak'] },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
  { key: 'published_at', label: 'Tanggal Terbit', type: 'datetime' },
];

const fields: FieldDef[] = [
  { name: 'title', label: 'Judul', type: 'text', required: true, full: true, placeholder: 'Contoh: Jadwal UTS Genap 2026/2027 Resmi Dirilis' },
  { name: 'category', label: 'Kategori', type: 'text', placeholder: 'Akademik, Kemahasiswaan, Organisasi…', hint: 'Kosongkan untuk memakai "Umum".' },
  { name: 'published_at', label: 'Tanggal terbit', type: 'datetime', required: true, hint: 'Waktu setempat (WIB).' },
  { name: 'action_label', label: 'Teks tombol', type: 'text', placeholder: 'Lihat Jadwal Ujian', hint: 'Opsional. Isi bersama tautan tombol.' },
  { name: 'action_url', label: 'Tautan tombol', type: 'url', placeholder: 'https://... atau /akademik', hint: 'Opsional.' },
  { name: 'summary', label: 'Ringkasan', type: 'textarea', rows: 3, placeholder: 'Penjelasan singkat pengumuman.' },
  { name: 'pinned', label: 'Sematkan di atas', type: 'switch', hint: 'Pengumuman tersemat tampil paling atas di beranda.' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
];

export default async function Page() {
  await requirePageAccess('pengumuman');
  const { rows, error } = await fetchAdminRows('announcements', ['pinned', false], ['published_at', false]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <CrudManager
        title="Pengumuman"
        description="Kelola pengumuman yang tampil di beranda. Pengumuman tersemat muncul paling atas."
        addLabel="Tambah Pengumuman"
        rows={rows}
        columns={columns}
        fields={fields}
        defaults={{ is_published: true, pinned: false, category: 'Umum', published_at: new Date().toISOString() }}
        searchKeys={['title', 'summary', 'category']}
        searchPlaceholder="Cari judul, ringkasan, atau kategori…"
        labelKey="title"
        saveAction={saveAnnouncement}
        deleteAction={deleteAnnouncement}
        loadError={error}
        emptyTitle="Belum ada pengumuman"
        emptyDescription="Pengumuman yang ditambahkan akan tampil di beranda sesuai status tayang."
      />
    </div>
  );
}
