import 'server-only';
import { revalidateTag } from 'next/cache';

/** Tag cache publik. Dipakai oleh query publik dan aksi admin (Fase 4). */
export const CACHE_TAGS = {
  settings: 'site-settings',
  contacts: 'division-contacts',
  announcements: 'announcements',
  opportunities: 'opportunities',
  events: 'events',
  news: 'news',
  galleries: 'galleries',
  members: 'members',
  merchandise: 'merchandise',
  exams: 'exam-schedules',
  links: 'important-links',
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

/**
 * Batalkan cache publik segera setelah mutasi admin.
 * `expire: 0` membuat permintaan berikutnya langsung mengambil data baru.
 */
export function revalidatePublicTags(...tags: CacheTag[]): void {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
}
