'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { opportunitySchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveOpportunity(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'opportunities',
      module: 'peluang',
      schema: opportunitySchema,
      tags: [CACHE_TAGS.opportunities],
      paths: ['/admin/peluang', '/peluang', '/'],
      labels: {
        created: 'Peluang berhasil ditambahkan.',
        updated: 'Peluang berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteOpportunity(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'opportunities',
      module: 'peluang',
      tags: [CACHE_TAGS.opportunities],
      paths: ['/admin/peluang', '/peluang', '/'],
      label: 'Peluang',
    },
    formData,
  );
}
