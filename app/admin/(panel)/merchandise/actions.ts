'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { merchandiseSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveMerchandise(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'merchandise',
      module: 'merchandise',
      schema: merchandiseSchema,
      tags: [CACHE_TAGS.merchandise],
      paths: ['/admin/merchandise', '/', '/kontak'],
      labels: {
        created: 'Produk merchandise berhasil ditambahkan.',
        updated: 'Produk merchandise berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteMerchandise(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'merchandise',
      module: 'merchandise',
      tags: [CACHE_TAGS.merchandise],
      paths: ['/admin/merchandise', '/', '/kontak'],
      label: 'Produk merchandise',
    },
    formData,
  );
}
