import { redirect } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { ToastProvider } from '@/components/ui/Toast';
import { getCurrentProfile } from '@/lib/auth';
import { signOutAction } from '@/app/admin/actions';

export const metadata = {
  title: 'Panel Admin',
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getCurrentProfile();
  if (!profile) redirect('/admin/login');

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-surface-subtle">
        <AdminSidebar
          role={profile.role}
          fullName={profile.fullName}
          signOut={signOutAction}
        />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </ToastProvider>
  );
}
