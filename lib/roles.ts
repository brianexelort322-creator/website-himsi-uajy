/** Peran admin dan modul yang boleh diakses. Aman dipakai di klien maupun server. */
export type AdminRole = 'super_admin' | 'kominfo' | 'soshum' | 'psdm' | 'usda';

export const ROLE_LABEL: Record<AdminRole, string> = {
  super_admin: 'Super Admin / PH',
  kominfo: 'KOMINFO',
  soshum: 'SOSHUM',
  psdm: 'PSDM',
  usda: 'USDA',
};

export type AdminModule =
  | 'ringkasan'
  | 'pengumuman'
  | 'peluang'
  | 'program-kerja'
  | 'berita'
  | 'pengurus'
  | 'merchandise'
  | 'jadwal-ujian'
  | 'pengaturan';

export const ROLE_MODULES: Record<AdminRole, AdminModule[]> = {
  super_admin: [
    'ringkasan',
    'pengumuman',
    'peluang',
    'program-kerja',
    'berita',
    'pengurus',
    'merchandise',
    'jadwal-ujian',
    'pengaturan',
  ],
  kominfo: ['ringkasan', 'pengumuman', 'berita', 'jadwal-ujian', 'pengaturan'],
  soshum: ['ringkasan', 'pengumuman', 'peluang', 'program-kerja'],
  psdm: ['ringkasan', 'peluang', 'program-kerja', 'pengurus', 'jadwal-ujian'],
  usda: ['ringkasan', 'merchandise'],
};

export function canAccess(role: AdminRole, module: AdminModule): boolean {
  return ROLE_MODULES[role].includes(module);
}
