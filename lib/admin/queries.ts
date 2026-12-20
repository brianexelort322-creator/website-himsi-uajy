import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import type { AdminRow } from '@/components/admin/types';

export type { AdminRow };

/** Ambil seluruh baris tabel untuk panel admin (memakai sesi pengguna). */
export async function fetchAdminRows(
  table: string,
  ...orders: [column: string, ascending?: boolean][]
): Promise<{ rows: AdminRow[]; error: string | null }> {
  if (!isSupabaseConfigured()) {
    return {
      rows: [],
      error: 'Supabase belum dikonfigurasi. Isi variabel lingkungan di .env.local lalu mulai ulang server.',
    };
  }
  try {
    const sb = await createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query: any = sb.from(table).select('*');
    for (const [column, ascending] of orders) {
      query = query.order(column, { ascending: ascending ?? true });
    }
    const { data, error } = await query;
    if (error) {
      console.error('[admin-query]', table, error);
      return {
        rows: [],
        error: 'Gagal memuat data dari Supabase. Periksa koneksi dan kebijakan akses (RLS).',
      };
    }
    return { rows: (data ?? []) as AdminRow[], error: null };
  } catch (err) {
    console.error('[admin-query]', table, err);
    return { rows: [], error: 'Terjadi kesalahan saat memuat data.' };
  }
}
