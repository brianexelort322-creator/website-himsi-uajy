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
      <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-surface-subtle lg:flex-row">
        <AdminSidebar
          role={profile.role}
          fullName={profile.fullName}
          signOut={signOutAction}
        />
        <main className="min-w-0 w-full flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
