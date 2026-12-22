import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import ProgramsExplorer from '@/components/public/ProgramsExplorer';
import { getEvents } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Program Kerja',
  description:
    'Program kerja dan agenda HIMSI UAJY Kabinet Red Warriors 2026/2027: kompetisi nasional, lokakarya teknologi, dan pengabdian masyarakat.',
  path: '/program-kerja',
});

export default async function ProgramKerjaPage() {
  const events = await getEvents();

  return (
    <div className="bg-surface">
      <PageHeader
        title="Program Kerja & Event HIMSI"
        description="Agenda kompetisi nasional, lokakarya teknologi, dan pengabdian masyarakat HIMSI UAJY periode 2026/2027."
        section="Program Kerja"
      />

      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8">
        <ProgramsExplorer events={events} />
      </ScrollFadeSection>
    </div>
  );
}
