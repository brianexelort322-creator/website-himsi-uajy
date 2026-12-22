'use server';

import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { gallerySchema, newsSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

export async function saveNews(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'news',
      module: 'berita',
      schema: newsSchema,
      tags: [CACHE_TAGS.news],
      paths: ['/admin/berita', '/berita', '/'],
      labels: {
        created: 'Berita berhasil ditambahkan.',
        updated: 'Berita berhasil diperbarui.',
      },
      afterSave: async (sb, id, payload) => {
        if (!payload.is_featured) return;
        const { error } = await sb
          .from('news')
          .update({ is_featured: false })
          .neq('id', id)
          .eq('is_featured', true);
        if (error) throw error;
      },
    },
    formData,
  );
}

export async function deleteNews(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'news',
      module: 'berita',
      tags: [CACHE_TAGS.news],
      paths: ['/admin/berita', '/berita', '/'],
      label: 'Berita',
    },
    formData,
  );
}

export async function saveGallery(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'galleries',
      module: 'berita',
      schema: gallerySchema,
      tags: [CACHE_TAGS.galleries],
      paths: ['/admin/berita', '/berita'],
      labels: {
        created: 'Album galeri berhasil ditambahkan.',
        updated: 'Album galeri berhasil diperbarui.',
      },
    },
    formData,
  );
}

export async function deleteGallery(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'galleries',
      module: 'berita',
      tags: [CACHE_TAGS.galleries],
      paths: ['/admin/berita', '/berita'],
      label: 'Album galeri',
    },
    formData,
  );
}
