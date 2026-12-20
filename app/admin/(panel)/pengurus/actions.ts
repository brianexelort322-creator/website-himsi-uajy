'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { memberSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveMember(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'members',
      module: 'pengurus',
      schema: memberSchema,
      tags: [CACHE_TAGS.members],
      paths: ['/admin/pengurus', '/tentang'],
      labels: {
        created: 'Pengurus berhasil ditambahkan.',
        updated: 'Pengurus berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteMember(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'members',
      module: 'pengurus',
      tags: [CACHE_TAGS.members],
      paths: ['/admin/pengurus', '/tentang'],
      label: 'Pengurus',
    },
    formData,
  );
}
