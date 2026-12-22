/** Tipe bersama untuk komponen admin (aman di klien). */

export type AdminRow = Record<string, unknown>;

export interface ColumnDef {
  key: string;
  label: string;
  type?: 'text' | 'boolean' | 'date' | 'datetime' | 'image' | 'badge' | 'currency';
  /** Label untuk kolom boolean, mis. ['Tayang', 'Draf']. */
  boolLabels?: [string, string];
  /** Terjemahan nilai untuk kolom badge, mis. { lomba: 'Lomba' }. */
  valueLabels?: Record<string, string>;
}

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  type:
    | 'text'
    | 'textarea'
    | 'select'
    | 'switch'
    | 'image'
    | 'date'
    | 'datetime'
    | 'time'
    | 'number'
    | 'url'
    | 'email';
  options?: FieldOption[];
  required?: boolean;
  hint?: string;
  placeholder?: string;
  /** Pakai lebar penuh (2 kolom) di formulir. */
  full?: boolean;
  /** Subfolder unggahan gambar di bucket `media`. */
  folder?: string;
  aspectClass?: string;
  fallbackPreview?: string;
  rows?: number;
  /** Tampilkan toolbar format (B, I, List, Subjudul) untuk field textarea. */
  toolbar?: boolean;
}
