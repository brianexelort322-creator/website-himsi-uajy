import { ExternalLink } from 'lucide-react';
import AcademicExplorer from '@/components/public/AcademicExplorer';
import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import Reveal from '@/components/public/Reveal';
import { getExamSchedules, getImportantLinks } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Akademik',
  description:
    'Jadwal resmi UTS dan UAS Program Studi Sistem Informasi UAJY beserta pembagian ruang, rentang NPM, dan tautan penting.',
  path: '/akademik',
});

export default async function AkademikPage() {
  const [exams, links] = await Promise.all([getExamSchedules(), getImportantLinks()]);

  return (
    <div className="bg-surface">
      <PageHeader
        title="Portal Akademik & Jadwal Ujian"
        description="Jadwal resmi UTS dan UAS Program Studi Sistem Informasi UAJY lengkap dengan pembagian ruang dan rentang NPM."
        section="Akademik"
      />

      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] space-y-10 px-5 py-10 lg:px-8">
        <AcademicExplorer exams={exams} />

        {links.length > 0 && (
          <div className="space-y-5 border-t border-border pt-8">
            <Reveal>
            <div>
              <h2 className="text-ink">Tautan Penting Program Studi</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Akses cepat dokumen resmi, kalender akademik, dan layanan administrasi prodi Sistem
                Informasi.
              </p>
            </div>
            </Reveal>

            <div
              className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                links.length >= 3 ? 'lg:grid-cols-4' : links.length === 2 ? 'lg:grid-cols-2' : ''
              }`}
            >
              {links.map((link, index) => (
                <Reveal key={link.id} delay={(index % 3) * 100} className="h-full">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-5 transition-colors duration-200 hover:border-maroon/40"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-semibold text-maroon">
                      {link.category}
                    </span>
                    <h3 className="text-base font-bold text-ink transition-colors group-hover:text-maroon">
                      {link.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-muted">{link.description}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-maroon">
                    Buka Tautan
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only">(membuka tab baru)</span>
                  </div>
                </a>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </ScrollFadeSection>
    </div>
  );
}
