'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { CACHE_TAGS, revalidatePublicTags } from '@/lib/cache';
import { guardAdmin, mapDbError } from '@/lib/admin/crud';
import { settingsSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveSettings(formData: FormData): Promise<ActionResult> {
  const guard = await guardAdmin('pengaturan');
  if (!guard.ok) return { ok: false, error: guard.error };

  const raw: Record<string, string> = {};
  for (const key of Object.keys(settingsSchema.shape)) {
    raw[key] = String(formData.get(key) ?? '');
  }
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return { ok: false, error: 'Periksa kembali isian pengaturan.', fieldErrors };
  }

  const sb = await createClient();
  const { error } = await sb
    .from('site_settings')
    .upsert({ id: 1, ...parsed.data }, { onConflict: 'id' })
    .select('id');
  if (error) {
    console.error('[admin-save-settings]', error);
    return { ok: false, error: mapDbError(error) };
  }

  revalidatePublicTags(CACHE_TAGS.settings);
  revalidatePath('/admin/pengaturan');
  revalidatePath('/', 'layout');

  return { ok: true, message: 'Pengaturan situs berhasil disimpan.' };
}
