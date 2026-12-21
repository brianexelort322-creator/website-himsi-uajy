import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/providers/SmoothScroll';
import { ToastProvider } from '@/components/ui/Toast';
import { getSiteSettings } from '@/lib/queries/public';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <ToastProvider>
      <SmoothScroll>
        <div className="flex min-h-screen flex-col bg-surface text-ink">
          <Navbar logoUrl={settings.logo_url} />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
        </div>
      </SmoothScroll>
    </ToastProvider>
  );
}
