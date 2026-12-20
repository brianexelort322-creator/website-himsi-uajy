const BULAN_PENDEK = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const BULAN_PANJANG = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/** Tanggal ISO (YYYY-MM-DD) ke "18 Des 2026". */
export function formatDateID(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return `${d.getDate()} ${BULAN_PENDEK[d.getMonth()]} ${d.getFullYear()}`;
}

/** Tanggal ISO ke "18 Desember 2026". */
export function formatDateLongID(isoDate: string): string {
  const d = new Date(isoDate.includes('T') ? isoDate : `${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return `${d.getDate()} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
}

const WIB_TIME_ZONE = 'Asia/Jakarta';

/** Tenggat (timestamptz) ke "18 Des 2026" dalam zona WIB. */
export function formatDeadlineDateID(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: WIB_TIME_ZONE,
  }).format(d);
}

/** Tenggat (timestamptz) ke "23.59 WIB". */
export function formatDeadlineTimeID(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const time = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: WIB_TIME_ZONE,
  }).format(d);
  return `${time} WIB`;
}

/** Rentang tanggal event (YYYY-MM-DD) ke "15 Jan – 28 Feb 2027". */
export function formatEventDateRangeID(start: string, end: string | null): string {
  if (!end || end === start) return formatDateLongID(start);
  const s = new Date(`${start}T00:00:00`);
  const e = new Date(`${end}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return formatDateID(start);
  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
    return `${s.getDate()}–${e.getDate()} ${BULAN_PANJANG[e.getMonth()]} ${e.getFullYear()}`;
  }
  return `${formatDateID(start)} – ${formatDateID(end)}`;
}

/** Jam "08:00:00" ke "08.00". */
export function formatTimeID(time: string): string {
  const [hour = '', minute = ''] = time.split(':');
  if (!hour || !minute) return time;
  return `${hour}.${minute}`;
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function formatKb(bytes: number): string {
  const kb = bytes / 1024;
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(kb))} KB`;
}

/** Ubah judul menjadi slug URL yang aman. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/** Potong teks menjadi ringkasan singkat. */
export function excerpt(text: string, max = 140): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}
