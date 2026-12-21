import CrudManager from '@/components/admin/CrudManager';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { OPPORTUNITY_TYPE_LABEL } from '@/lib/labels';
import { deleteOpportunity, saveOpportunity } from './actions';

const columns: ColumnDef[] = [
  { key: 'title', label: 'Judul' },
  { key: 'type', label: 'Jenis', type: 'badge', valueLabels: OPPORTUNITY_TYPE_LABEL },
  { key: 'deadline', label: 'Tenggat', type: 'datetime' },
  { key: 'is_upcoming', label: 'Segera', type: 'boolean', boolLabels: ['Segera', 'Tidak'] },
  { key: 'pinned', label: 'Tersemat', type: 'boolean', boolLabels: ['Tersemat', 'Tidak'] },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const fields: FieldDef[] = [
  { name: 'title', label: 'Judul', type: 'text', required: true, full: true, placeholder: 'Contoh: UI/UX Design Challenge Nasional 2026' },
  { name: 'slug', label: 'Slug URL', type: 'text', required: true, placeholder: 'uiux-design-challenge-2026', hint: 'Huruf kecil, angka, dan tanda hubung. Dipakai di /peluang/slug.' },
  {
    name: 'type',
    label: 'Jenis pengembangan',
    type: 'select',
    required: true,
    options: [
      { value: 'lomba', label: OPPORTUNITY_TYPE_LABEL.lomba },
      { value: 'magang', label: OPPORTUNITY_TYPE_LABEL.magang },
      { value: 'open_recruitment', label: OPPORTUNITY_TYPE_LABEL.open_recruitment },
    ],
  },
  { name: 'organizer', label: 'Penyelenggara', type: 'text', placeholder: 'Nama instansi/komunitas' },
  { name: 'deadline', label: 'Tenggat pendaftaran', type: 'datetime', required: true, hint: 'Waktu setempat (WIB). Status Buka/Urgensi/Kritis/Tutup dihitung otomatis.' },
  { name: 'is_upcoming', label: 'Tandai "Segera"', type: 'switch', hint: 'Tampilkan badge Segera sebelum pendaftaran resmi dibuka.' },
  { name: 'registration_url', label: 'Tautan pendaftaran', type: 'url', placeholder: 'https://forms.gle/...' },
  { name: 'location', label: 'Lokasi', type: 'text', placeholder: 'Daring / Yogyakarta' },
  { name: 'fee', label: 'Biaya', type: 'text', placeholder: 'Gratis / Rp75.000 / tim' },
  { name: 'summary', label: 'Ringkasan', type: 'textarea', rows: 2, placeholder: 'Ringkasan singkat untuk kartu pengembangan.' },
  { name: 'description', label: 'Deskripsi lengkap', type: 'textarea', rows: 4, required: true, hint: 'Pisahkan paragraf dengan baris kosong.' },
  { name: 'benefits', label: 'Manfaat / keuntungan', type: 'textarea', rows: 3, hint: 'Satu manfaat per baris (atau pisahkan dengan koma).' },
  { name: 'poster_url', label: 'Poster', type: 'image', folder: 'peluang', aspectClass: 'aspect-[4/3]' },
  { name: 'pinned', label: 'Sematkan di atas', type: 'switch' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
];

export default async function Page() {
  await requirePageAccess('peluang');
  const { rows, error } = await fetchAdminRows('opportunities', ['pinned', false], ['deadline', true]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <CrudManager
        title="Pengembangan"
        description="Kelola informasi lomba, magang, dan open recruitment. Status pengembangan dihitung otomatis dari tenggat."
        addLabel="Tambah Pengembangan"
        rows={rows}
        columns={columns}
        fields={fields}
        defaults={{ type: 'lomba', is_published: true, is_upcoming: false, pinned: false, registration_url: '#' }}
        searchKeys={['title', 'organizer', 'slug', 'location']}
        searchPlaceholder="Cari judul, penyelenggara, atau slug…"
        labelKey="title"
        saveAction={saveOpportunity}
        deleteAction={deleteOpportunity}
        loadError={error}
        emptyTitle="Belum ada pengembangan"
        emptyDescription="Tambahkan lomba, magang, atau open recruitment agar tampil di halaman Pengembangan."
      />
    </div>
  );
}
