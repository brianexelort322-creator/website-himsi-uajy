import CrudManager from '@/components/admin/CrudManager';
import type { AdminRow, ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { EVENT_CATEGORIES } from '@/lib/labels';
import { deleteEvent, saveEvent } from './actions';

const columns: ColumnDef[] = [
  { key: 'title', label: 'Judul' },
  { key: 'category', label: 'Kategori', type: 'badge' },
  { key: 'start_date', label: 'Mulai', type: 'date' },
  { key: 'end_date', label: 'Selesai', type: 'date' },
  { key: 'is_featured', label: 'Unggulan', type: 'boolean', boolLabels: ['Unggulan', 'Biasa'] },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const fields: FieldDef[] = [
  { name: 'title', label: 'Judul', type: 'text', required: true, full: true, placeholder: 'Contoh: Technology Art Summit (T-ArtS) 4.0' },
  { name: 'slug', label: 'Slug URL', type: 'text', required: true, placeholder: 't-arts-4', hint: 'Dipakai di /program-kerja/slug.' },
  {
    name: 'category',
    label: 'Kategori',
    type: 'select',
    required: true,
    options: EVENT_CATEGORIES.map((category) => ({ value: category, label: category })),
  },
  { name: 'tagline', label: 'Tagline', type: 'text', full: true, placeholder: 'Satu kalimat pendek di bawah judul.' },
  { name: 'start_date', label: 'Tanggal mulai', type: 'date', required: true },
  { name: 'end_date', label: 'Tanggal selesai', type: 'date', hint: 'Kosongkan bila hanya satu hari.' },
  { name: 'date_label', label: 'Label jadwal', type: 'text', full: true, placeholder: 'Contoh: Maret 2027', hint: 'Tampil menggantikan rentang tanggal bila diisi, mis. "Menyesuaikan · 2027".' },
  { name: 'note', label: 'Keterangan kecil', type: 'text', full: true, placeholder: 'Contoh: Satu kepanitiaan terpadu bersama Dies Natalis SI & HIMSI', hint: 'Tampil sebagai catatan di kartu dan halaman detail. Opsional.' },
  { name: 'location', label: 'Lokasi', type: 'text' },
  { name: 'audience', label: 'Sasaran peserta', type: 'text' },
  { name: 'summary', label: 'Ringkasan', type: 'textarea', rows: 2 },
  { name: 'description', label: 'Deskripsi lengkap', type: 'textarea', rows: 4, required: true, hint: 'Pisahkan paragraf dengan baris kosong.' },
  { name: 'poster_url', label: 'Poster', type: 'image', folder: 'program-kerja', aspectClass: 'aspect-[4/3]' },
  {
    name: 'registration_url',
    label: 'Link pendaftaran',
    type: 'url',
    placeholder: 'https://forms.gle/...',
    hint: 'Opsional. Form pendaftaran peserta (mis. Google Form). Tampil sebagai tombol "Daftar Sekarang" di panel Pendaftaran & Panduan.',
  },
  {
    name: 'guidebook_url',
    label: 'Link guidebook (panduan)',
    type: 'url',
    placeholder: 'https://drive.google.com/...',
    hint: 'Opsional. Buku panduan atau syarat lomba (PDF/Drive). Tampil sebagai tombol "Unduh Guidebook" di panel Pendaftaran & Panduan.',
  },
  {
    name: 'album_url',
    label: 'Link dokumentasi kegiatan',
    type: 'url',
    placeholder: 'https://drive.google.com/...',
    hint: 'Opsional. Album foto/video setelah acara (Google Drive/YouTube). Tampil terpisah di bagian Dokumentasi Kegiatan, bukan di panel pendaftaran.',
  },
  { name: 'sort_order', label: 'Urutan tampil', type: 'number', hint: 'Angka kecil tampil lebih dulu.' },
  { name: 'is_featured', label: 'Program unggulan', type: 'switch', hint: 'Ditampilkan lebih menonjol di halaman Program Kerja.' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
  {
    name: 'branches_text',
    label: 'Cabang lomba',
    type: 'textarea',
    rows: 3,
    hint: 'Satu cabang per baris: Nama | Sasaran | Biaya | Hadiah | Ringkasan',
    placeholder: 'UI/UX Design | Mahasiswa D3/D4/S1 | Rp75.000 / tim | Total Hadiah Rp7.500.000 | Perancangan solusi UX.',
  },
  {
    name: 'timeline_text',
    label: 'Linimasa',
    type: 'textarea',
    rows: 3,
    hint: 'Satu tahap per baris: Label | Judul | Rentang Tanggal | Deskripsi',
    placeholder: '01 | Pendaftaran Gelombang I | 15 – 31 Januari 2027 | Peserta mengisi formulir.',
  },
  {
    name: 'faqs_text',
    label: 'FAQ',
    type: 'textarea',
    rows: 3,
    hint: 'Satu FAQ per baris: Pertanyaan | Jawaban',
    placeholder: 'Apakah peserta mendapat sertifikat? | Ya, e-sertifikat resmi panitia.',
  },
];

function joinLines(items: AdminRow[], pick: (row: AdminRow) => string[]): string {
  return items
    .map((row) => pick(row).map((value) => String(value ?? '')).join(' | '))
    .join('\n');
}

export default async function Page() {
  await requirePageAccess('program-kerja');
  const [eventsRes, branchesRes, timelineRes, faqsRes] = await Promise.all([
    fetchAdminRows('events', ['sort_order', true], ['start_date', true]),
    fetchAdminRows('event_branches', ['sort_order', true]),
    fetchAdminRows('event_timeline', ['sort_order', true]),
    fetchAdminRows('event_faqs', ['sort_order', true]),
  ]);

  const byEvent = (list: AdminRow[]) => {
    const map = new Map<string, AdminRow[]>();
    for (const item of list) {
      const key = String(item.event_id ?? '');
      const bucket = map.get(key);
      if (bucket) bucket.push(item);
      else map.set(key, [item]);
    }
    return map;
  };
  const branches = byEvent(branchesRes.rows);
  const timeline = byEvent(timelineRes.rows);
  const faqs = byEvent(faqsRes.rows);

  const rows: AdminRow[] = eventsRes.rows.map((event) => {
    const id = String(event.id ?? '');
    return {
      ...event,
      branches_text: joinLines(branches.get(id) ?? [], (row) => [
        String(row.name ?? ''),
        String(row.audience ?? ''),
        String(row.fee ?? ''),
        String(row.prize ?? ''),
        String(row.summary ?? ''),
      ]),
      timeline_text: joinLines(timeline.get(id) ?? [], (row) => [
        String(row.step_label ?? ''),
        String(row.title ?? ''),
        String(row.date_range ?? ''),
        String(row.description ?? ''),
      ]),
      faqs_text: joinLines(faqs.get(id) ?? [], (row) => [
        String(row.question ?? ''),
        String(row.answer ?? ''),
      ]),
    };
  });

  const loadError =
    eventsRes.error ??
    branchesRes.error ??
    timelineRes.error ??
    faqsRes.error ??
    null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <CrudManager
        title="Program Kerja"
        description="Kelola program kerja, cabang lomba, linimasa, dan FAQ. Setiap program tampil di halaman Program Kerja."
        addLabel="Tambah Program Kerja"
        rows={rows}
        columns={columns}
        fields={fields}
        defaults={{ category: 'Kompetisi', is_published: true, is_featured: false, sort_order: 1 }}
        searchKeys={['title', 'slug', 'category', 'location']}
        searchPlaceholder="Cari judul, slug, atau kategori…"
        labelKey="title"
        saveAction={saveEvent}
        deleteAction={deleteEvent}
        loadError={loadError}
        emptyTitle="Belum ada program kerja"
        emptyDescription="Tambahkan program kerja beserta cabang lomba, linimasa, dan FAQ."
      />
    </div>
  );
}
