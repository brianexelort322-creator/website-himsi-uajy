import { examSchema } from '@/lib/admin/schemas';

/** Utilitas impor CSV jadwal ujian (aman dipakai di klien). */

export const EXAM_CSV_COLUMNS = [
  'exam_type',
  'course_code',
  'course_name',
  'class_name',
  'day',
  'exam_date',
  'start_time',
  'end_time',
  'room',
  'npm_start',
  'npm_end',
  'lecturer',
  'semester',
] as const;

export const EXAM_CSV_TEMPLATE = [
  EXAM_CSV_COLUMNS.join(','),
  'UTS,SI301,Pemrograman Web Lanjut,A,Senin,2027-01-12,08:00,09:40,Lab SI 1,241712001,241712045,Y. Sigit Purnomo S.T. M.Kom.,Genap 2026/2027',
].join('\n');

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

const REQUIRED_HEADERS = [
  'exam_type',
  'course_name',
  'exam_date',
  'start_time',
  'end_time',
  'npm_start',
  'npm_end',
];

export interface ExamCsvRow {
  /** Nomor baris di berkas CSV (mulai dari 1, termasuk header). */
  line: number;
  data: Record<string, unknown>;
  errors: string[];
}

export interface ExamCsvResult {
  rows: ExamCsvRow[];
  fileErrors: string[];
}

function parseCsvMatrix(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, '');
  const firstLine = src.split(/\r?\n/, 1)[0] ?? '';
  const delimiter = !firstLine.includes(',') && firstLine.includes(';')
    ? ';'
    : !firstLine.includes(',') && firstLine.includes('\t')
      ? '\t'
      : ',';

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      continue;
    }
    if (ch === delimiter) {
      row.push(cell);
      cell = '';
      continue;
    }
    if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      continue;
    }
    cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

export function normalizeExamDate(value: string): string {
  const v = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const m = v.match(/^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/);
  if (m) {
    return `${m[3]}-${(m[2] ?? '').padStart(2, '0')}-${(m[1] ?? '').padStart(2, '0')}`;
  }
  return v;
}

export function normalizeExamTime(value: string): string {
  const v = value.trim();
  const m = v.match(/^(\d{1,2})[:.](\d{2})$/);
  if (m) return `${(m[1] ?? '').padStart(2, '0')}:${m[2] ?? '00'}`;
  return v;
}

function deriveDay(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return HARI_ID[d.getDay()] ?? '';
}

/** Uraikan dan validasi teks CSV. Setiap baris membawa daftar kesalahan sendiri. */
export function validateExamCsv(text: string): ExamCsvResult {
  const matrix = parseCsvMatrix(text);
  if (matrix.length === 0) {
    return { rows: [], fileErrors: ['Berkas CSV kosong. Salin data dari spreadsheet atau tempel teksnya.'] };
  }
  const header = (matrix[0] ?? []).map((h) => h.trim().toLowerCase());
  const missing = REQUIRED_HEADERS.filter((h) => !header.includes(h));
  if (missing.length > 0) {
    return {
      rows: [],
      fileErrors: [`Kolom wajib tidak ditemukan: ${missing.join(', ')}. Gunakan template CSV yang tersedia.`],
    };
  }

  const rows: ExamCsvRow[] = [];
  for (let i = 1; i < matrix.length; i++) {
    const cells = matrix[i] ?? [];
    const raw: Record<string, string> = {};
    header.forEach((h, idx) => {
      if (h) raw[h] = (cells[idx] ?? '').trim();
    });
    raw.exam_date = normalizeExamDate(raw.exam_date ?? '');
    raw.start_time = normalizeExamTime(raw.start_time ?? '');
    raw.end_time = normalizeExamTime(raw.end_time ?? '');
    if (!raw.day) raw.day = deriveDay(raw.exam_date ?? '');

    const parsed = examSchema.safeParse({ ...raw, is_published: 'true' });
    const errors: string[] = [];
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        if (!errors.includes(issue.message)) errors.push(issue.message);
      }
    }
    let data: Record<string, unknown>;
    if (parsed.success) {
      const { id: _id, ...rest } = parsed.data;
      data = rest as Record<string, unknown>;
    } else {
      data = raw;
    }
    rows.push({ line: i + 1, data, errors });
  }

  if (rows.length === 0) {
    return { rows, fileErrors: ['Tidak ada baris data di bawah header.'] };
  }
  return { rows, fileErrors: [] };
}
