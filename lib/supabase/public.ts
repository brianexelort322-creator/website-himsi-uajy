import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getPublicSupabaseEnv, isSupabaseConfigured } from './env';

/**
 * Klien Supabase baca-saja untuk halaman publik.
 * Tidak memakai cookie/request sehingga aman dipanggil di dalam cache ISR.
 */
export function createPublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  const { url, anonKey } = getPublicSupabaseEnv();
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
