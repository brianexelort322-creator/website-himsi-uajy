import { createBrowserClient } from '@supabase/ssr';
import { getPublicSupabaseEnv } from './env';

/** Klien Supabase untuk komponen browser. Hanya memakai kunci publik. */
export function createClient() {
  const { url, anonKey } = getPublicSupabaseEnv();
  return createBrowserClient(url, anonKey);
}
