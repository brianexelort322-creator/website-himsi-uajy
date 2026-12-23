import Navbar from '@/components/layout/Navbar';
import ChristmasBanner from '@/components/public/ChristmasBanner';
import HeroSnowfall from '@/components/public/HeroSnowfall';
import { ENABLE_CHRISTMAS_THEME } from '@/lib/site-config';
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
          {ENABLE_CHRISTMAS_THEME && <ChristmasBanner />}
          <Navbar logoUrl={settings.logo_url} />
          {ENABLE_CHRISTMAS_THEME && <HeroSnowfall />}
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
        </div>
      </SmoothScroll>
    </ToastProvider>
  );
}
