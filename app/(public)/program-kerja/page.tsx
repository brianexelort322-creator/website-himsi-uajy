import PageHeader from '@/components/public/PageHeader';
import ProgramsExplorer from '@/components/public/ProgramsExplorer';
import { getEvents } from '@/lib/queries/public';

export const revalidate = 300;

export const metadata = { title: 'Program Kerja' };

export default async function ProgramKerjaPage() {
  const events = await getEvents();

  return (
    <div className="bg-surface">
      <PageHeader
        title="Program Kerja & Event HIMSI"
        description="Agenda kompetisi nasional, lokakarya teknologi, dan pengabdian masyarakat HIMSI UAJY periode 2026/2027."
        section="Program Kerja"
      />

      <section className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8">
        <ProgramsExplorer events={events} />
      </section>
    </div>
  );
}
