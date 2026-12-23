import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ZodType } from 'zod';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { getCurrentProfile } from '@/lib/auth';
import { canAccess, type AdminModule } from '@/lib/roles';
import { revalidatePublicTags, type CacheTag } from '@/lib/cache';
import type { ActionResult } from '@/lib/admin/result';

interface DbErrorLike {
  code?: string;
  message?: string;
}

/** Terjemahkan kode error Postgres/Supabase menjadi pesan berbahasa Indonesia. */
export function mapDbError(error: DbErrorLike): string {
  if (error.code === '23505') return 'Data dengan judul, nama, atau slug yang sama sudah ada.';
  if (error.code === '23503') return 'Data masih terhubung dengan data lain. Hapus data terkait terlebih dahulu.';
  if (error.code === '23514') return 'Isian melanggar aturan data. Periksa rentang tanggal, jam, atau pilihan.';
  if (error.code === '23502') return 'Ada isian wajib yang belum diisi.';
  if (error.code === '42501') return 'Anda tidak memiliki izin untuk tindakan ini.';
  if (error.code === 'PGRST204' || error.code === '42703') {
    return 'Struktur tabel di database belum sinkron dengan aplikasi. Jalankan migrasi SQL terbaru lalu simpan ulang.';
  }
  return `Terjadi kesalahan pada server data${error.code ? ` (kode ${error.code})` : ''}. Coba lagi.`;
}

export async function guardAdmin(
  module: AdminModule,
): Promise<{ ok: true; profileId: string } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase belum dikonfigurasi. Isi variabel lingkungan di .env.local.' };
  }
  const profile = await getCurrentProfile();
  if (!profile) return { ok: false, error: 'Sesi berakhir. Silakan masuk kembali.' };
  if (!canAccess(profile.role, module)) {
    return { ok: false, error: 'Anda tidak memiliki akses ke modul ini.' };
  }
  return { ok: true, profileId: profile.id };
}

export interface SaveConfig<T extends Record<string, unknown>> {
  table: string;
  module: AdminModule;
  schema: ZodType<T>;
  tags: CacheTag[];
  paths: string[];
  /** Kolom bantu yang tidak disimpan ke tabel (mis. teks detail event). */
  stripKeys?: string[];
  primaryKey?: string;
  labels: { created: string; updated: string };
  afterSave?: (sb: SupabaseClient, id: string, payload: T) => Promise<void>;
}

export interface DeleteConfig {
  table: string;
  module: AdminModule;
  tags: CacheTag[];
  paths: string[];
  primaryKey?: string;
  label: string;
}

function readFormData(formData: FormData): Record<string, string> {
  const raw: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    raw[key] = typeof value === 'string' ? value : '';
  }
  return raw;
}

function revalidate(config: { tags: CacheTag[]; paths: string[] }): void {
  revalidatePublicTags(...config.tags);
  for (const path of config.paths) revalidatePath(path);
}

/** Simpan (tambah/ubah) satu baris tabel setelah validasi Zod dan cek peran. */
export async function saveRecord<T extends Record<string, unknown>>(
  config: SaveConfig<T>,
  formData: FormData,
): Promise<ActionResult> {
  const guard = await guardAdmin(config.module);
  if (!guard.ok) return { ok: false, error: guard.error };

  const parsed = config.schema.safeParse(readFormData(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return { ok: false, error: 'Periksa kembali isian formulir.', fieldErrors };
  }

  const payload = parsed.data;
  const pk = config.primaryKey ?? 'id';
  const pkValue = typeof payload[pk] === 'string' && payload[pk] ? (payload[pk] as string) : null;

  const row: Record<string, unknown> = { ...payload };
  if (pk === 'id') delete row.id;
  for (const key of config.stripKeys ?? []) delete row[key];

  const sb = await createClient();
  let savedId: string | null = pkValue;

  if (pkValue) {
    const { data, error } = await sb.from(config.table).update(row).eq(pk, pkValue).select(pk).maybeSingle();
    if (error) {
      console.error('[admin-save]', config.table, error);
      return { ok: false, error: mapDbError(error) };
    }
    if (!data) {
      return { ok: false, error: 'Data tidak ditemukan atau Anda tidak memiliki akses untuk mengubahnya.' };
    }
  } else {
    const { data, error } = await sb.from(config.table).insert(row).select(pk).single();
    if (error) {
      console.error('[admin-save]', config.table, error);
      return { ok: false, error: mapDbError(error) };
    }
    savedId = String((data as unknown as Record<string, unknown>)[pk] ?? '');
  }

  if (config.afterSave && savedId) {
    try {
      await config.afterSave(sb, savedId, payload);
    } catch (error) {
      console.error('[admin-after-save]', config.table, error);
      revalidate(config);
      return {
        ok: false,
        error: 'Data utama tersimpan, tetapi bagian detail gagal disimpan. Periksa isian detail lalu simpan ulang.',
      };
    }
  }

  revalidate(config);
  return { ok: true, message: pkValue ? config.labels.updated : config.labels.created };
}

/** Hapus satu baris tabel berdasarkan kunci utama. */
export async function deleteRecord(config: DeleteConfig, formData: FormData): Promise<ActionResult> {
  const guard = await guardAdmin(config.module);
  if (!guard.ok) return { ok: false, error: guard.error };

  const pk = config.primaryKey ?? 'id';
  const id = String(formData.get(pk) ?? '').trim();
  if (!id) return { ok: false, error: 'Data yang akan dihapus tidak valid.' };

  const sb = await createClient();
  const { data, error } = await sb.from(config.table).delete().eq(pk, id).select(pk);
  if (error) {
    console.error('[admin-delete]', config.table, error);
    return { ok: false, error: mapDbError(error) };
  }
  if (!data || data.length === 0) {
    return { ok: false, error: 'Data tidak ditemukan atau Anda tidak memiliki akses untuk menghapusnya.' };
  }

  revalidate(config);
  return { ok: true, message: `${config.label} berhasil dihapus.` };
}
