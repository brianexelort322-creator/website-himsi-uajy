import CrudManager from '@/components/admin/CrudManager';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { deleteMerchandise, saveMerchandise } from './actions';

const columns: ColumnDef[] = [
  { key: 'image_url', label: 'Gambar', type: 'image' },
  { key: 'name', label: 'Nama produk' },
  { key: 'price', label: 'Harga', type: 'currency' },
  { key: 'po_open', label: 'Open PO', type: 'boolean', boolLabels: ['Open PO', 'Tidak'] },
  { key: 'po_coming_soon', label: 'Segera', type: 'boolean', boolLabels: ['Segera', 'Tidak'] },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const fields: FieldDef[] = [
  { name: 'name', label: 'Nama produk', type: 'text', required: true, full: true, placeholder: 'Korsa Resmi HIMSI UAJY 2026/2027' },
  { name: 'price', label: 'Harga (Rp)', type: 'number', required: true, hint: 'Angka saja, tanpa titik. Contoh: 165000.' },
  { name: 'order_url', label: 'Tautan pemesanan', type: 'url', placeholder: 'https://forms.gle/... atau https://wa.me/...', hint: 'Dipakai saat status Open PO. Kosongkan bila belum ada.' },
  { name: 'description', label: 'Deskripsi', type: 'textarea', rows: 3 },
  { name: 'sizes', label: 'Pilihan ukuran', type: 'textarea', rows: 2, hint: 'Pisahkan dengan koma, mis. S, M, L, XL. Kosongkan bila tanpa ukuran.', placeholder: 'S, M, L, XL, XXL' },
  { name: 'size_guide', label: 'Panduan ukuran', type: 'textarea', rows: 2, hint: 'Teks panduan yang tampil di dialog ukuran.' },
  { name: 'image_url', label: 'Gambar produk', type: 'image', folder: 'merchandise', aspectClass: 'aspect-square', fallbackPreview: '/images/merch-himsi.jpg' },
  { name: 'sort_order', label: 'Urutan tampil', type: 'number' },
  { name: 'po_open', label: 'Open PO (pendaftaran dibuka)', type: 'switch', hint: 'Tombol pesan aktif bila Open PO menyala.' },
  { name: 'po_coming_soon', label: 'Segera (belum dibuka)', type: 'switch', hint: 'Tidak boleh menyala bersamaan dengan Open PO.' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
];

export default async function Page() {
  await requirePageAccess('merchandise');
  const { rows, error } = await fetchAdminRows('merchandise', ['sort_order', true]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <CrudManager
        title="Merchandise"
        description="Kelola katalog merchandise resmi HIMSI. Situs tidak memproses pembayaran; pesanan diarahkan ke tautan formulir atau WhatsApp."
        addLabel="Tambah Produk"
        rows={rows}
        columns={columns}
        fields={fields}
        defaults={{ price: 0, po_open: false, po_coming_soon: false, is_published: true, sort_order: 1 }}
        searchKeys={['name', 'description']}
        searchPlaceholder="Cari nama produk…"
        labelKey="name"
        saveAction={saveMerchandise}
        deleteAction={deleteMerchandise}
        loadError={error}
        emptyTitle="Belum ada merchandise"
        emptyDescription="Tambahkan produk merchandise beserta harga dan status PO."
      />
    </div>
  );
}
