import { ExternalLink } from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import OpportunitiesExplorer from '@/components/public/OpportunitiesExplorer';
import { buttonClasses } from '@/components/ui/Button';
import { getOpportunities, getSiteSettings } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Pengembangan',
  description:
    'Kurasi kesempatan lomba, magang, dan rekrutmen terbaru untuk mahasiswa Sistem Informasi UAJY dari HIMSI UAJY.',
  path: '/peluang',
});

export default async function PeluangPage() {
  const [opportunities, settings] = await Promise.all([getOpportunities(), getSiteSettings()]);
  const submitUrl = settings.submit_opportunity_form_url;
  const submitIsExternal = /^https?:\/\//.test(submitUrl);

  return (
    <div className="bg-surface">
      <PageHeader
        title="Pengembangan Lomba, Magang & Rekrutmen"
        description="Kurasi kesempatan karier, kompetisi, dan rekrutmen terbaru bagi mahasiswa Sistem Informasi UAJY."
        section="Pengembangan"
      >
        {submitIsExternal && (
          <a href={submitUrl} target="_blank" rel="noreferrer" className={buttonClasses('gold', 'lg')}>
            Kirim Info Pengembangan
            <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">(membuka tab baru)</span>
          </a>
        )}
      </PageHeader>

      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8">
        <OpportunitiesExplorer opportunities={opportunities} />
      </ScrollFadeSection>
    </div>
  );
}
