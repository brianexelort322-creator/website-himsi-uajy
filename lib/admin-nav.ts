import type { AdminModule } from '@/lib/roles';

export const MODULE_LABEL: Record<AdminModule, string> = {
  ringkasan: 'Ringkasan',
  pengumuman: 'Pengumuman',
  peluang: 'Pengembangan',
  'program-kerja': 'Program Kerja',
  berita: 'Berita',
  pengurus: 'Pengurus',
  merchandise: 'Merchandise',
  'jadwal-ujian': 'Jadwal Ujian',
  pengaturan: 'Pengaturan Situs',
};

export function moduleHref(module: AdminModule): string {
  return module === 'ringkasan' ? '/admin' : `/admin/${module}`;
}
