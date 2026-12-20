import 'server-only';
import { createClient } from '@supabase/supabase-js';

/**
 * Klien admin dengan SERVICE_ROLE_KEY. Hanya boleh dipakai di server.
 * Jangan pernah mengimpor file ini dari komponen 'use client'.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY belum diisi.');
  }
  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
