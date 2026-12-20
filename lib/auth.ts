import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { ROLE_MODULES, type AdminRole } from '@/lib/roles';

export interface AdminProfile {
  id: string;
  fullName: string;
  role: AdminRole;
}

/** Ambil profil pengurus yang sedang login. Mengembalikan null bila belum login. */
export async function getCurrentProfile(): Promise<AdminProfile | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, role')
    .eq('id', user.id)
    .maybeSingle();

  if (error || !data) return null;
  const role = data.role as AdminRole;
  if (!ROLE_MODULES[role]) return null;
  return { id: data.id, fullName: data.full_name ?? user.email ?? 'Pengurus', role };
}
