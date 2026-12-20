import CrudManager from '@/components/admin/CrudManager';
import ExamImport from '@/components/admin/ExamImport';
import type { ColumnDef, FieldDef } from '@/components/admin/types';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { EXAM_DAYS, EXAM_TYPES } from '@/lib/labels';
import { deleteExam, deleteLink, importExams, saveExam, saveLink } from './actions';

const examColumns: ColumnDef[] = [
  { key: 'exam_type', label: 'Jenis', type: 'badge' },
  { key: 'course_name', label: 'Mata Kuliah' },
  { key: 'course_code', label: 'Kode' },
  { key: 'class_name', label: 'Kelas' },
  { key: 'day', label: 'Hari' },
  { key: 'exam_date', label: 'Tanggal', type: 'date' },
  { key: 'start_time', label: 'Mulai' },
  { key: 'end_time', label: 'Selesai' },
  { key: 'room', label: 'Ruang' },
  { key: 'npm_start', label: 'NPM Awal' },
  { key: 'npm_end', label: 'NPM Akhir' },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const examFields: FieldDef[] = [
  {
    name: 'exam_type',
    label: 'Jenis ujian',
    type: 'select',
    required: true,
    options: EXAM_TYPES.map((type) => ({ value: type, label: type })),
  },
  { name: 'semester', label: 'Semester', type: 'text', placeholder: 'Genap 2026/2027' },
  { name: 'course_code', label: 'Kode mata kuliah', type: 'text', placeholder: 'SI301' },
  { name: 'course_name', label: 'Nama mata kuliah', type: 'text', required: true, placeholder: 'Pemrograman Web Lanjut' },
  { name: 'class_name', label: 'Kelas', type: 'text', placeholder: 'A' },
  {
    name: 'day',
    label: 'Hari',
    type: 'select',
    required: true,
    options: EXAM_DAYS.map((day) => ({ value: day, label: day })),
  },
  { name: 'exam_date', label: 'Tanggal ujian', type: 'date', required: true },
  { name: 'start_time', label: 'Jam mulai', type: 'time', required: true },
  { name: 'end_time', label: 'Jam selesai', type: 'time', required: true },
  { name: 'room', label: 'Ruang', type: 'text', placeholder: 'Lab SI 1 (R. 3312)' },
  { name: 'npm_start', label: 'NPM awal', type: 'number', required: true, hint: 'Angka saja, contoh: 241712001.' },
  { name: 'npm_end', label: 'NPM akhir', type: 'number', required: true, hint: 'Harus lebih besar atau sama dengan NPM awal.' },
  { name: 'lecturer', label: 'Dosen pengampu', type: 'text', full: true, placeholder: 'Nama dosen' },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch', hint: 'Matikan untuk menyimpan sebagai draf.' },
];

const linkColumns: ColumnDef[] = [
  { key: 'title', label: 'Judul tautan' },
  { key: 'category', label: 'Kategori', type: 'badge' },
  { key: 'url', label: 'URL' },
  { key: 'is_published', label: 'Status', type: 'boolean', boolLabels: ['Tayang', 'Draf'] },
];

const linkFields: FieldDef[] = [
  { name: 'title', label: 'Judul tautan', type: 'text', required: true, full: true, placeholder: 'Kalender Akademik UAJY 2026/2027' },
  { name: 'url', label: 'URL', type: 'url', required: true, full: true, placeholder: 'https://...' },
  { name: 'category', label: 'Kategori', type: 'text', placeholder: 'Kalender, Dokumen, Panduan, Sistem…', hint: 'Kosongkan untuk memakai "Tautan".' },
  { name: 'sort_order', label: 'Urutan tampil', type: 'number' },
  { name: 'description', label: 'Deskripsi', type: 'textarea', rows: 2 },
  { name: 'is_published', label: 'Tayangkan di situs', type: 'switch' },
];

export default async function Page() {
  await requirePageAccess('jadwal-ujian');
  const [examsRes, linksRes] = await Promise.all([
    fetchAdminRows('exam_schedules', ['exam_date', true], ['start_time', true]),
    fetchAdminRows('important_links', ['sort_order', true]),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
      <CrudManager
        title="Jadwal Ujian"
        description="Kelola jadwal UTS/UAS yang tampil di halaman Akademik. Tambah manual per baris atau impor banyak sekaligus lewat CSV."
        addLabel="Tambah Jadwal"
        rows={examsRes.rows}
        columns={examColumns}
        fields={examFields}
        defaults={{ exam_type: 'UTS', day: 'Senin', is_published: true }}
        searchKeys={['course_name', 'course_code', 'class_name', 'room', 'lecturer', 'day', 'semester']}
        searchPlaceholder="Cari mata kuliah, ruang, dosen, atau hari…"
        labelKey="course_name"
        saveAction={saveExam}
        deleteAction={deleteExam}
        loadError={examsRes.error}
        emptyTitle="Belum ada jadwal ujian"
        emptyDescription="Tambahkan jadwal satu per satu atau gunakan impor CSV di bawah."
      />

      <ExamImport importAction={importExams} />

      <div className="border-t border-border pt-8">
        <CrudManager
          title="Tautan Penting Akademik"
          description="Kelola tautan penting prodi (kalender akademik, template, panduan, sistem) yang tampil di halaman Akademik."
          asSection
          addLabel="Tambah Tautan"
          rows={linksRes.rows}
          columns={linkColumns}
          fields={linkFields}
          defaults={{ category: 'Tautan', sort_order: 1, is_published: true }}
          searchKeys={['title', 'description', 'category', 'url']}
          searchPlaceholder="Cari judul atau kategori…"
          labelKey="title"
          saveAction={saveLink}
          deleteAction={deleteLink}
          loadError={linksRes.error}
          emptyTitle="Belum ada tautan penting"
          emptyDescription="Tambahkan tautan penting prodi untuk halaman Akademik."
        />
      </div>
    </div>
  );
}
