'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, guardAdmin, mapDbError, saveRecord } from '@/lib/admin/crud';
import { examSchema, importantLinkSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';
import { revalidatePublicTags } from '@/lib/cache';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

const EXAM_PATHS = ['/admin/jadwal-ujian', '/akademik'];
const LINK_PATHS = ['/admin/jadwal-ujian', '/akademik'];

export async function saveExam(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'exam_schedules',
      module: 'jadwal-ujian',
      schema: examSchema,
      tags: [CACHE_TAGS.exams],
      paths: EXAM_PATHS,
      labels: {
        created: 'Jadwal ujian berhasil ditambahkan.',
        updated: 'Jadwal ujian berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteExam(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'exam_schedules',
      module: 'jadwal-ujian',
      tags: [CACHE_TAGS.exams],
      paths: EXAM_PATHS,
      label: 'Jadwal ujian',
    },
    formData,
  );
}

/** Impor banyak jadwal dari baris CSV yang sudah divalidasi di pratinjau (divalidasi ulang di server). */
export async function importExams(formData: FormData): Promise<ActionResult> {
  const guard = await guardAdmin('jadwal-ujian');
  if (!guard.ok) return { ok: false, error: guard.error };

  let rawRows: unknown;
  try {
    rawRows = JSON.parse(String(formData.get('rows') ?? '[]'));
  } catch {
    return { ok: false, error: 'Data impor tidak valid. Ulangi pemilihan berkas CSV.' };
  }
  if (!Array.isArray(rawRows) || rawRows.length === 0) {
    return { ok: false, error: 'Tidak ada baris valid untuk diimpor.' };
  }
  if (rawRows.length > 500) {
    return { ok: false, error: 'Maksimal 500 baris per impor. Pecah berkas menjadi beberapa bagian.' };
  }

  const valid: Record<string, unknown>[] = [];
  let skipped = 0;
  for (const item of rawRows) {
    const parsed = examSchema.safeParse(item);
    if (!parsed.success) {
      skipped += 1;
      continue;
    }
    const { id: _id, ...row } = parsed.data;
    valid.push(row);
  }
  if (valid.length === 0) {
    return { ok: false, error: 'Semua baris tidak valid. Periksa kembali berkas CSV.' };
  }

  const sb = await createClient();
  const { data, error } = await sb
    .from('exam_schedules')
    .upsert(valid, {
      onConflict: 'exam_type,course_code,class_name,exam_date,start_time',
      ignoreDuplicates: false,
    })
    .select('id');
  if (error) {
    console.error('[admin-import-exams]', error);
    return { ok: false, error: mapDbError(error) };
  }

  revalidatePublicTags(CACHE_TAGS.exams);
  for (const path of EXAM_PATHS) revalidatePath(path);

  const saved = data?.length ?? valid.length;
  const skippedText = skipped > 0 ? ` ${skipped} baris tidak valid dilewati.` : '';
  return { ok: true, message: `${saved} jadwal berhasil diimpor.${skippedText}` };
}

export async function saveLink(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'important_links',
      module: 'jadwal-ujian',
      schema: importantLinkSchema,
      tags: [CACHE_TAGS.links],
      paths: LINK_PATHS,
      labels: {
        created: 'Tautan penting berhasil ditambahkan.',
        updated: 'Tautan penting berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteLink(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'important_links',
      module: 'jadwal-ujian',
      tags: [CACHE_TAGS.links],
      paths: LINK_PATHS,
      label: 'Tautan penting',
    },
    formData,
  );
}
