import CrudManager from '@/components/admin/CrudManager';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { DIVISION_KEYS, DIVISION_NAME } from '@/lib/labels';
import { deleteMember, saveMember } from './actions';

const columns: ColumnDef[] = [
  { key: 'photo_url', label: 'Foto', type: 'image' },
  { key: 'photo_nonformal_url', label: 'Foto non-formal', type: 'image' },
  { key: 'name', label: 'Nama' },
  { key: 'position', label: 'Jabatan' },
  { key: 'division', label: 'Divisi', type: 'badge' },
  { key: 'batch', label: 'Angkatan' },
  { key: 'is_active', label: 'Status', type: 'boolean', boolLabels: ['Aktif', 'Nonaktif'] },
];

const fields: FieldDef[] = [
  { name: 'name', label: 'Nama lengkap', type: 'text', required: true, placeholder: 'Nama pengurus' },
  { name: 'position', label: 'Jabatan', type: 'text', placeholder: 'Ketua Himpunan / Kepala Divisi' },
  {
    name: 'division',
    label: 'Divisi',
    type: 'select',
    required: true,
    options: DIVISION_KEYS.map((division) => ({
      value: division,
      label: `${division}: ${DIVISION_NAME[division]}`,
    })),
  },
  { name: 'batch', label: 'Angkatan', type: 'text', placeholder: 'SI 2024' },
  { name: 'instagram_url', label: 'Tautan Instagram', type: 'url', placeholder: 'https://instagram.com/username', hint: 'Opsional.' },
  { name: 'sort_order', label: 'Urutan tampil', type: 'number', hint: 'Angka kecil tampil lebih dulu di dalam divisi.' },
  { name: 'photo_url', label: 'Foto pengurus', type: 'image', folder: 'pengurus', aspectClass: 'aspect-[3/4]', fallbackPreview: '/images/workshop-uiux.jpg' },
  { name: 'photo_nonformal_url', label: 'Foto non-formal', type: 'image', folder: 'pengurus', aspectClass: 'aspect-[3/4]', fallbackPreview: '/images/workshop-uiux.jpg', hint: 'Opsional. Tampil sebagai slide kedua di kartu pengurus halaman Tentang.' },
  { name: 'is_active', label: 'Tampilkan sebagai pengurus aktif', type: 'switch', hint: 'Matikan untuk menyembunyikan dari halaman Tentang.' },
];

export default async function Page() {
  await requirePageAccess('pengurus');
  const { rows, error } = await fetchAdminRows('members', ['division', true], ['sort_order', true]);

  return (
    <div className="mx-auto max-w-6xl">
      <CrudManager
        title="Pengurus"
        description="Kelola daftar pengurus per divisi yang tampil di halaman Tentang."
        addLabel="Tambah Pengurus"
        rows={rows}
        columns={columns}
        fields={fields}
        defaults={{ division: 'PH', is_active: true, sort_order: 1 }}
        searchKeys={['name', 'position', 'division', 'batch']}
        searchPlaceholder="Cari nama, jabatan, atau divisi…"
        labelKey="name"
        saveAction={saveMember}
        deleteAction={deleteMember}
        loadError={error}
        emptyTitle="Belum ada pengurus"
        emptyDescription="Tambahkan pengurus beserta foto, jabatan, dan divisinya."
      />
    </div>
  );
}
