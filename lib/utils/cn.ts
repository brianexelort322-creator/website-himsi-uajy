export type ClassValue = string | false | null | undefined;

/** Gabungkan kelas Tailwind yang bersyarat. */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(' ');
}
