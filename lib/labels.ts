import type {
  DivisionKey,
  EventCategory,
  ExamDay,
  ExamType,
  OpportunityType,
} from '@/lib/types';

export const OPPORTUNITY_TYPE_LABEL: Record<OpportunityType, string> = {
  lomba: 'Lomba',
  magang: 'Magang',
  open_recruitment: 'Open Recruitment',
};

export const EVENT_CATEGORIES: EventCategory[] = [
  'Kompetisi',
  'Akademik',
  'Pengabdian',
  'Internal',
];

export const EXAM_TYPES: ExamType[] = ['UTS', 'UAS'];

export const EXAM_DAYS: ExamDay[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const DIVISION_KEYS: DivisionKey[] = ['PH', 'PSDM', 'SOSHUM', 'KOMINFO', 'USDA'];

export const DIVISION_NAME: Record<DivisionKey, string> = {
  PH: 'Pengurus Harian',
  PSDM: 'Pengembangan Sumber Daya Manusia',
  SOSHUM: 'Sosial dan Hubungan Masyarakat',
  KOMINFO: 'Komunikasi dan Informasi',
  USDA: 'Usaha Dana',
};

export const DIVISION_FOCUS: Record<DivisionKey, string> = {
  PH: 'Koordinasi umum, administrasi, dan keuangan organisasi',
  PSDM: 'Kaderisasi, Pengembangan Potensi & Prestasi Mahasiswa',
  SOSHUM: 'Pengabdian Masyarakat, Aspirasi & Kemitraan Eksternal',
  KOMINFO: 'Media Sosial, Publikasi Informasi & Dokumentasi Kegiatan',
  USDA: 'Merchandise Resmi, Kewirausahaan & Dana Kreatif',
};

export const DIVISION_DESCRIPTION: Record<DivisionKey, string> = {
  PH: 'Pengurus Harian: Ketua, Wakil Ketua, Sekretaris Umum, dan Bendahara Umum.',
  PSDM: `${DIVISION_NAME.PSDM}: ${DIVISION_FOCUS.PSDM}.`,
  SOSHUM: `${DIVISION_NAME.SOSHUM}: ${DIVISION_FOCUS.SOSHUM}.`,
  KOMINFO: `${DIVISION_NAME.KOMINFO}: ${DIVISION_FOCUS.KOMINFO}.`,
  USDA: `${DIVISION_NAME.USDA}: ${DIVISION_FOCUS.USDA}.`,
};
