import Image from 'next/image';
import { Award, Compass, Layers, Target } from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import ChantBand from '@/components/public/ChantBand';
import MembersExplorer from '@/components/public/MembersExplorer';
import Reveal from '@/components/public/Reveal';
import { DIVISION_FOCUS, DIVISION_NAME } from '@/lib/labels';
import { FALLBACK_SETTINGS } from '@/lib/fallback-data';
import { getMembers, getSiteSettings } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Tentang',
  description:
    'Profil, visi, misi, filosofi, dan struktur pengurus HIMSI UAJY, Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta.',
  path: '/tentang',
});

const DIVISION_CARDS = [
  { code: 'PSDM', title: DIVISION_NAME.PSDM },
  { code: 'SOSHUM', title: DIVISION_NAME.SOSHUM },
  { code: 'KOMINFO', title: DIVISION_NAME.KOMINFO },
  { code: 'USDA', title: DIVISION_NAME.USDA },
] as const;

// Titik tengah tiap kolom grid 4 kolom (gap 1rem) untuk garis cabang horizontal.
const DIVISION_COLUMN_CENTERS = [
  'calc((100% - 3rem) / 8)',
  'calc((100% - 3rem) * 3 / 8 + 1rem)',
  'calc((100% - 3rem) * 5 / 8 + 2rem)',
  'calc(100% - (100% - 3rem) / 8)',
];

export default async function TentangPage() {
  const [settings, members] = await Promise.all([getSiteSettings(), getMembers()]);
  const s = settings;
  const aboutDescription = s.about_description || FALLBACK_SETTINGS.about_description;
  const visionText = s.vision_text || FALLBACK_SETTINGS.vision_text;
  const missions = s.mission_items.length > 0 ? s.mission_items : FALLBACK_SETTINGS.mission_items;
  const philosophyText = s.philosophy_text || FALLBACK_SETTINGS.philosophy_text;

  return (
    <div className="bg-surface">
      <PageHeader
        title="Tentang HIMSI UAJY"
        description={aboutDescription}
        section="Tentang"
      />

      {/* Identitas lembaga */}
      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 pt-10 lg:px-8 lg:pt-12">
        <Reveal className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <div className="flex shrink-0 items-center gap-4">
            <Image
              src="/images/logo-himsi.png"
              alt="Logo HIMSI UAJY"
              width={326}
              height={320}
              className="h-16 w-16 object-contain"
            />
            <span className="h-10 w-px bg-border" aria-hidden="true" />
            <Image
              src="/images/logo-uajy.png"
              alt="Logo Universitas Atma Jaya Yogyakarta"
              width={203}
              height={240}
              className="h-16 w-auto object-contain"
            />
          </div>
          <p className="min-w-0 flex-1 text-sm leading-relaxed text-ink-muted">
            Organisasi kemahasiswaan resmi{' '}
            <strong className="font-semibold text-ink">Program Studi Sistem Informasi</strong>,
            Fakultas Teknologi Industri, Universitas Atma Jaya Yogyakarta.
          </p>
        </Reveal>
      </ScrollFadeSection>

      {/* Visi, misi, dan filosofi */}
      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="space-y-4 rounded-2xl border border-border border-t-4 border-t-gold bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
              <Compass className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-2xl text-ink">Visi Kepengurusan</h2>
            <p className="leading-relaxed text-ink-muted">{visionText}</p>
          </Reveal>

          <Reveal delay={100} className="space-y-4 rounded-2xl border border-border border-t-4 border-t-maroon bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
              <Target className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-2xl text-ink">Misi Strategis</h2>
            <ul className="space-y-2.5 text-sm text-ink-muted sm:text-base">
              {missions.map((mission) => (
                <li key={mission} className="flex items-start gap-2.5">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-6 flex flex-col gap-6 rounded-2xl border border-border bg-surface-subtle p-6 sm:p-8 md:flex-row md:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold">
            <Award className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-ink">Filosofi {s.cabinet_name}</h3>
            <p className="max-w-4xl text-sm text-ink-muted sm:text-base">{philosophyText}</p>
          </div>
        </Reveal>
      </ScrollFadeSection>

      {/* Pita chant resmi HIMSI UAJY */}
      <ChantBand periodLabel={s.period_label} />

      {/* Bagan struktur organisasi */}
      <ScrollFadeSection as="section" className="border-y border-border bg-surface-subtle">
        <Reveal className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-ink">Struktur Organisasi {s.period_label}</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Alur koordinasi Pengurus Harian dan empat divisi operasional HIMSI UAJY.
            </p>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[680px] space-y-6">
              <div className="mx-auto max-w-md rounded-2xl border-2 border-maroon bg-maroon p-5 text-center text-white">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-maroon">
                  <Layers className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Pimpinan Inti</span>
                </div>
                <div className="text-lg font-bold">Pengurus Harian (PH)</div>
                <div className="mt-1 text-xs text-white/85">
                  Ketua Himpunan, Wakil Ketua, Sekretaris Umum, Bendahara Umum
                </div>
              </div>

              {/* Garis penghubung: vertikal dari PH, cabang horizontal, lalu turun ke tiap divisi */}
              <div aria-hidden="true" className="relative h-12">
                <span className="absolute top-0 left-1/2 h-6 w-0.5 -translate-x-1/2 bg-maroon/40" />
                <span
                  className="absolute top-6 h-0.5 bg-maroon/40"
                  style={{
                    left: 'calc((100% - 3rem) / 8)',
                    right: 'calc((100% - 3rem) / 8)',
                  }}
                />
                {DIVISION_COLUMN_CENTERS.map((left) => (
                  <span
                    key={left}
                    className="absolute top-6 h-6 w-0.5 -translate-x-1/2 bg-maroon/40"
                    style={{ left }}
                  />
                ))}
              </div>

              <div className="grid grid-cols-4 items-stretch gap-4">
                {DIVISION_CARDS.map((division) => (
                  <div
                    key={division.code}
                    className="flex h-full flex-col items-center rounded-2xl border border-border border-t-4 border-t-maroon bg-white p-4 text-center"
                  >
                    <div className="inline-block rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-bold text-maroon">
                      {division.code}
                    </div>
                    <div className="mt-2 flex min-h-10 items-center justify-center text-sm leading-5 font-bold text-ink">
                      {division.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {DIVISION_FOCUS[division.code]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </ScrollFadeSection>

      {/* Daftar pengurus per divisi */}
      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
        <MembersExplorer members={members} />
      </ScrollFadeSection>
    </div>
  );
}
