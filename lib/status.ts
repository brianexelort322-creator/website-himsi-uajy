export type OpportunityStatusKind = 'buka' | 'urgensi' | 'kritis' | 'segera' | 'tutup';

export interface ComputedOpportunityStatus {
  kind: OpportunityStatusKind;
  label: string;
  /** Sisa waktu dalam jam (negatif bila sudah lewat). */
  hoursLeft: number;
  archived: boolean;
}

const HOUR_MS = 60 * 60 * 1000;

/**
 * Status peluang dihitung otomatis dari tenggat (timestamptz).
 * - `isUpcoming` = sakelar "Segera" dari admin (belum dibuka).
 * - items yang melewati tenggat otomatis menjadi arsip (Tutup).
 */
export function computeOpportunityStatus(
  deadlineIso: string,
  options: { isUpcoming?: boolean; now?: Date } = {},
): ComputedOpportunityStatus {
  const now = options.now ?? new Date();
  const deadline = new Date(deadlineIso);
  const diffMs = deadline.getTime() - now.getTime();
  const hoursLeft = Math.floor(diffMs / HOUR_MS);

  if (Number.isNaN(deadline.getTime())) {
    return { kind: 'tutup', label: 'Tutup', hoursLeft: 0, archived: true };
  }
  if (diffMs <= 0) {
    return { kind: 'tutup', label: 'Tutup', hoursLeft, archived: true };
  }
  if (options.isUpcoming) {
    return { kind: 'segera', label: 'Segera', hoursLeft, archived: false };
  }
  if (diffMs <= 24 * HOUR_MS) {
    return { kind: 'kritis', label: 'Tutup ≤ 24 jam', hoursLeft, archived: false };
  }
  if (diffMs <= 7 * 24 * HOUR_MS) {
    const days = Math.ceil(diffMs / (24 * HOUR_MS));
    return { kind: 'urgensi', label: `Tutup ${days} hari lagi`, hoursLeft, archived: false };
  }
  return { kind: 'buka', label: 'Buka', hoursLeft, archived: false };
}

export type EventStatus = 'Akan Datang' | 'Berlangsung' | 'Selesai';

/** Status event dihitung dari tanggal mulai dan selesai. */
export function computeEventStatus(
  startDate: string,
  endDate: string | null,
  now: Date = new Date(),
): EventStatus {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${(endDate ?? startDate)}T23:59:59`);
  if (Number.isNaN(start.getTime())) return 'Akan Datang';
  if (now < start) return 'Akan Datang';
  if (now > end) return 'Selesai';
  return 'Berlangsung';
}

export type MerchStatus = 'Open PO' | 'Segera' | 'Tutup';
