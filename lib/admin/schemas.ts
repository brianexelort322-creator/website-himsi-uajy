import { z } from 'zod';
import { DIVISION_KEYS, EVENT_CATEGORIES, EXAM_DAYS, EXAM_TYPES } from '@/lib/labels';

/** Validasi formulir admin (aman dipakai di klien dan server). */

const trim = (v: unknown) => (typeof v === 'string' ? v.trim() : v);

const HTTP_URL = /^https?:\/\/[^\s]+$/i;
const RELATIVE_URL = /^\/(?!\/)[^\s]*$/;

export const boolField = z.preprocess(
  (v) => v === true || v === 'true' || v === 'on' || v === 1 || v === '1',
  z.boolean(),
);

function requiredText(label: string, max = 200, min = 1) {
  return z
    .string()
    .trim()
    .min(min, min === 1 ? `${label} wajib diisi.` : `${label} minimal ${min} karakter.`)
    .max(max, `${label} maksimal ${max} karakter.`);
}

function optionalText(max = 300) {
  return z.preprocess(
    trim,
    z
      .string()
      .max(max, `Maksimal ${max} karakter.`)
      .default(''),
  );
}

export const slugField = z
  .string()
  .trim()
  .min(3, 'Slug minimal 3 karakter.')
  .max(80, 'Slug maksimal 80 karakter.')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-).');

export const listField = z.preprocess(
  (v) => {
    if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
    if (typeof v !== 'string') return [];
    return v
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  },
  z.array(z.string().min(1)).max(40, 'Maksimal 40 item.'),
);

/** Daftar teks per baris (textarea). Baris kosong diabaikan. */
export const linesField = z.preprocess(
  (v) =>
    (Array.isArray(v) ? v : typeof v === 'string' ? v.split(/\r?\n/) : [])
      .map((s) => String(s).trim())
      .filter(Boolean),
  z.array(z.string().min(1).max(500, 'Satu baris maksimal 500 karakter.')).max(20, 'Maksimal 20 baris.'),
);

const LOCAL_IMAGE_PATH = /^\/(?!\/)[A-Za-z0-9._~\-/]*$/;
const HTTPS_IMAGE_URL = /^https:\/\/[^\s]+$/i;

/** Hanya path lokal /images/... (tanpa // dan ..) atau URL https yang diizinkan. */
function isSafeImageUrl(v: string): boolean {
  if (v.startsWith('/')) {
    return LOCAL_IMAGE_PATH.test(v) && !v.split('/').includes('..');
  }
  return HTTPS_IMAGE_URL.test(v);
}

/** URL gambar: kosong menjadi null. Menerima path lokal (/images/...) atau URL https. */
export const imageField = z.preprocess(
  (v) => (typeof v === 'string' ? v.trim() : ''),
  z
    .string()
    .max(500, 'URL gambar terlalu panjang.')
    .refine(
      (v) => v === '' || isSafeImageUrl(v),
      'URL gambar tidak valid (contoh: /images/foto.jpg atau https://...).',
    )
    .transform((v) => (v === '' ? null : v)),
);

/** Tautan opsional: kosong atau '#' menjadi '#', selain itu harus http(s) atau path '/'. */
export const linkField = z.preprocess(
  trim,
  z
    .string()
    .max(600, 'URL terlalu panjang.')
    .refine(
      (v) => v === '' || v === '#' || HTTP_URL.test(v) || RELATIVE_URL.test(v),
      'Format tautan tidak valid (contoh: https://contoh.com atau /akademik).',
    )
    .transform((v) => (v === '' ? '#' : v)),
);

/** URL opsional: kosong menjadi null. */
export const optionalUrlField = z.preprocess(
  trim,
  z
    .string()
    .max(600, 'URL terlalu panjang.')
    .refine(
      (v) => v === '' || HTTP_URL.test(v) || RELATIVE_URL.test(v),
      'Format URL tidak valid (contoh: https://contoh.com).',
    )
    .transform((v) => (v === '' || v === '#' ? null : v)),
);

/** URL wajib. */
export const requiredUrlField = z.preprocess(
  trim,
  z
    .string()
    .max(600, 'URL terlalu panjang.')
    .refine(
      (v) => HTTP_URL.test(v) || RELATIVE_URL.test(v),
      'URL wajib diisi dengan format https://...',
    ),
);

export const emailField = z.preprocess(
  trim,
  z
    .string()
    .max(160, 'Email maksimal 160 karakter.')
    .refine((v) => v === '' || z.email().safeParse(v).success, 'Format email tidak valid.'),
);

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const dateField = z
  .string()
  .trim()
  .regex(DATE_RE, 'Tanggal wajib diisi (format YYYY-MM-DD).')
  .refine((v) => !Number.isNaN(new Date(`${v}T00:00:00`).getTime()), 'Tanggal tidak valid.');

export const optionalDateField = z.preprocess(
  trim,
  z
    .string()
    .refine((v) => v === '' || (DATE_RE.test(v) && !Number.isNaN(new Date(`${v}T00:00:00`).getTime())), 'Tanggal tidak valid.')
    .transform((v) => (v === '' ? null : v)),
);

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const timeField = z.string().trim().regex(TIME_RE, 'Jam wajib diisi (format JJ:MM, contoh 08:00).');

export const datetimeField = z
  .string()
  .trim()
  .min(1, 'Tanggal dan waktu wajib diisi.')
  .refine((v) => !Number.isNaN(Date.parse(v)), 'Tanggal dan waktu tidak valid.')
  .transform((v) => new Date(v).toISOString());

export const optionalDatetimeField = z.preprocess(
  trim,
  z
    .string()
    .refine((v) => v === '' || !Number.isNaN(Date.parse(v)), 'Tanggal dan waktu tidak valid.')
    .transform((v) => (v === '' ? null : new Date(v).toISOString())),
);

function intField(label: string, min = 0, max = 1_000_000) {
  return z.preprocess(
    (v) => {
      const s = typeof v === 'string' ? v.trim() : String(v ?? '');
      return s === '' ? '' : Number(s);
    },
    z
      .number({ error: `${label} harus berupa angka.` })
      .int(`${label} harus bilangan bulat.`)
      .min(min, `${label} minimal ${min}.`)
      .max(max, `${label} maksimal ${max.toLocaleString('id-ID')}.`),
  );
}

function enumField<T extends string>(values: readonly T[], label: string) {
  return z
    .string()
    .trim()
    .superRefine((v, ctx) => {
      if (!(values as readonly string[]).includes(v)) {
        ctx.addIssue({ code: 'custom', message: `${label} tidak valid.` });
      }
    })
    .transform((v) => v as T);
}

const idField = z.string().optional();

// ---------------------------------------------------------------------
// Pengumuman
// ---------------------------------------------------------------------
export const announcementSchema = z.object({
  id: idField,
  title: requiredText('Judul', 160, 3),
  summary: optionalText(600),
  category: z.preprocess(
    trim,
    z
      .string()
      .max(60, 'Kategori maksimal 60 karakter.')
      .default('')
      .transform((v) => (v === '' ? 'Umum' : v)),
  ),
  action_label: optionalText(60),
  action_url: optionalUrlField,
  pinned: boolField,
  is_published: boolField,
  published_at: datetimeField,
});

// ---------------------------------------------------------------------
// Peluang
// ---------------------------------------------------------------------
export const opportunitySchema = z.object({
  id: idField,
  slug: slugField,
  title: requiredText('Judul', 160, 3),
  type: enumField(['lomba', 'magang', 'open_recruitment'] as const, 'Jenis pengembangan'),
  organizer: optionalText(120),
  summary: optionalText(500),
  description: requiredText('Deskripsi', 5000, 10),
  deadline: datetimeField,
  is_upcoming: boolField,
  location: optionalText(160),
  fee: optionalText(80),
  benefits: listField,
  registration_url: linkField,
  poster_url: imageField,
  pinned: boolField,
  is_published: boolField,
});

// ---------------------------------------------------------------------
// Program kerja (event) + detail anak
// ---------------------------------------------------------------------
export const eventSchema = z
  .object({
    id: idField,
    slug: slugField,
    title: requiredText('Judul', 180, 3),
    tagline: optionalText(200),
    category: enumField(EVENT_CATEGORIES, 'Kategori'),
    summary: optionalText(600),
    description: requiredText('Deskripsi', 8000, 10),
    start_date: dateField,
    end_date: optionalDateField,
    date_label: optionalText(120),
    location: optionalText(200),
    audience: optionalText(200),
    poster_url: imageField,
    guidebook_url: optionalUrlField,
    registration_url: optionalUrlField,
    album_url: optionalUrlField,
    note: optionalText(300),
    is_featured: boolField,
    is_published: boolField,
    sort_order: intField('Urutan', 0, 999),
    branches_text: optionalText(6000),
    timeline_text: optionalText(6000),
    faqs_text: optionalText(8000),
  })
  .refine((d) => !d.end_date || d.end_date >= d.start_date, {
    message: 'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.',
    path: ['end_date'],
  });

// ---------------------------------------------------------------------
// Berita & galeri
// ---------------------------------------------------------------------
export const newsSchema = z.object({
  id: idField,
  slug: slugField,
  title: requiredText('Judul', 180, 3),
  category: enumField(['Kegiatan', 'Prestasi', 'Akademik', 'Rilis Pers'] as const, 'Kategori'),
  excerpt: optionalText(400),
  body: requiredText('Isi berita', 15000, 20),
  cover_url: imageField,
  album_url: optionalUrlField,
  author: optionalText(100),
  is_published: boolField,
  is_featured: boolField,
  published_at: datetimeField,
});

export const gallerySchema = z.object({
  id: idField,
  title: requiredText('Judul album', 140, 3),
  description: optionalText(400),
  platform: enumField(['Google Drive', 'YouTube'] as const, 'Platform'),
  external_url: requiredUrlField,
  cover_url: imageField,
  event_date: optionalDateField,
  photo_count: optionalText(40),
  is_published: boolField,
  sort_order: intField('Urutan', 0, 999),
});

// ---------------------------------------------------------------------
// Pengurus
// ---------------------------------------------------------------------
export const memberSchema = z.object({
  id: idField,
  name: requiredText('Nama', 100, 2),
  position: optionalText(100),
  division: enumField(DIVISION_KEYS, 'Divisi'),
  batch: optionalText(40),
  photo_url: imageField,
  photo_nonformal_url: imageField,
  instagram_url: optionalUrlField,
  sort_order: intField('Urutan', 0, 999),
  is_active: boolField,
});

// ---------------------------------------------------------------------
// Merchandise
// ---------------------------------------------------------------------
export const merchandiseSchema = z
  .object({
    id: idField,
    name: requiredText('Nama produk', 120, 2),
    description: optionalText(600),
    price: intField('Harga', 0, 100_000_000),
    sizes: listField,
    size_guide: optionalText(600),
    po_open: boolField,
    po_coming_soon: boolField,
    order_url: linkField,
    image_url: imageField,
    is_published: boolField,
    sort_order: intField('Urutan', 0, 999),
  })
  .refine((d) => !(d.po_open && d.po_coming_soon), {
    message: 'Pilih salah satu status: Open PO atau Segera (tidak keduanya).',
    path: ['po_coming_soon'],
  });

// ---------------------------------------------------------------------
// Jadwal ujian & tautan penting
// ---------------------------------------------------------------------
export const examSchema = z
  .object({
    id: idField,
    exam_type: enumField(EXAM_TYPES, 'Jenis ujian'),
    course_code: optionalText(20),
    course_name: requiredText('Mata kuliah', 120, 2),
    class_name: optionalText(20),
    day: enumField(EXAM_DAYS, 'Hari'),
    exam_date: dateField,
    start_time: timeField,
    end_time: timeField,
    room: optionalText(80),
    npm_start: intField('NPM awal', 1, 9_999_999_999),
    npm_end: intField('NPM akhir', 1, 9_999_999_999),
    lecturer: optionalText(120),
    semester: optionalText(60),
    is_published: boolField,
  })
  .refine((d) => d.npm_end >= d.npm_start, {
    message: 'NPM akhir tidak boleh lebih kecil dari NPM awal.',
    path: ['npm_end'],
  })
  .refine((d) => d.end_time > d.start_time, {
    message: 'Jam selesai harus lebih lambat dari jam mulai.',
    path: ['end_time'],
  });

export const importantLinkSchema = z.object({
  id: idField,
  title: requiredText('Judul tautan', 120, 2),
  description: optionalText(400),
  url: requiredUrlField,
  category: z.preprocess(
    trim,
    z
      .string()
      .max(60, 'Kategori maksimal 60 karakter.')
      .default('')
      .transform((v) => (v === '' ? 'Tautan' : v)),
  ),
  sort_order: intField('Urutan', 0, 999),
  is_published: boolField,
});

// ---------------------------------------------------------------------
// Pengaturan situs & kontak divisi
// ---------------------------------------------------------------------
export const settingsSchema = z.object({
  period_label: requiredText('Periode', 20, 4),
  cabinet_name: optionalText(120),
  hero_title: requiredText('Judul hero', 180, 5),
  hero_subtitle: optionalText(600),
  hero_image_url: imageField,
  logo_url: imageField,
  favicon_url: imageField,
  banner_url: imageField,
  about_description: optionalText(800),
  vision_text: optionalText(1200),
  mission_items: linesField,
  philosophy_text: optionalText(1200),
  instagram_handle: optionalText(80),
  instagram_url: linkField,
  facebook_handle: optionalText(100),
  facebook_url: linkField,
  youtube_channel: optionalText(100),
  youtube_url: linkField,
  official_email: emailField,
  whatsapp_number: optionalText(40),
  whatsapp_url: linkField,
  service_hours: optionalText(160),
  address: optionalText(400),
  maps_url: linkField,
  maps_embed_url: optionalUrlField,
  aspirasi_form_url: linkField,
  submit_opportunity_form_url: linkField,
  partnership_email: emailField,
  partnership_text: optionalText(800),
  show_oprec_banner: boolField,
  oprec_title: optionalText(160),
  oprec_description: optionalText(600),
  oprec_deadline: optionalDatetimeField,
  oprec_cta_label: optionalText(60),
  oprec_cta_url: linkField,
});
