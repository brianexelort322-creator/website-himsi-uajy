import 'server-only';
import { redirect } from 'next/navigation';
import { getCurrentProfile } from '@/lib/auth';
import { canAccess, type AdminModule } from '@/lib/roles';

/** Pastikan pengguna login dan berhak membuka halaman modul admin. */
export async function requirePageAccess(module: AdminModule) {
  const profile = await getCurrentProfile();
  if (!profile) redirect('/admin/login');
  if (!canAccess(profile.role, module)) redirect('/admin');
  return profile;
}
