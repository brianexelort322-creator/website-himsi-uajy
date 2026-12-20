'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { announcementSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveAnnouncement(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'announcements',
      module: 'pengumuman',
      schema: announcementSchema,
      tags: [CACHE_TAGS.announcements],
      paths: ['/admin/pengumuman', '/'],
      labels: {
        created: 'Pengumuman berhasil ditambahkan.',
        updated: 'Pengumuman berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteAnnouncement(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'announcements',
      module: 'pengumuman',
      tags: [CACHE_TAGS.announcements],
      paths: ['/admin/pengumuman', '/'],
      label: 'Pengumuman',
    },
    formData,
  );
}
