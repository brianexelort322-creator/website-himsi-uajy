import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ExternalLink,
  FolderOpen,
  Info,
  MapPin,
  Trophy,
  Users,
} from 'lucide-react';
import EventSubNav from '@/components/public/EventSubNav';
import FaqAccordion from '@/components/public/FaqAccordion';
import Reveal from '@/components/public/Reveal';
import SmartImage from '@/components/SmartImage';
import { buttonClasses } from '@/components/ui/Button';
import { EventStatusBadge } from '@/components/ui/StatusBadge';
import { getEventBySlug, getEvents } from '@/lib/queries/public';
import { computeEventStatus } from '@/lib/status';
import { formatEventDateRangeID } from '@/lib/utils/format';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;
export const dynamicParams = true;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: 'Program Kerja Tidak Ditemukan' };
  return createPageMetadata({
    title: event.title,
    description: event.summary || event.description.slice(0, 160),
    path: `/program-kerja/${event.slug}`,
    image: event.poster_url,
    imageAlt: `Poster ${event.title}`,
  });
}

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function ProgramKerjaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const status = computeEventStatus(event.start_date, event.end_date);
  const hasRegistration =
    isExternalUrl(event.registration_url) || isExternalUrl(event.guidebook_url);
  const hasDocumentation = isExternalUrl(event.album_url);

  const subNavItems = [
    { id: 'gambaran', label: 'Gambaran Umum' },
    ...(event.branches.length > 0 ? [{ id: 'cabang', label: 'Cabang Lomba' }] : []),
    ...(event.timeline.length > 0 ? [{ id: 'linimasa', label: 'Linimasa' }] : []),
    ...(event.faqs.length > 0 ? [{ id: 'faq', label: 'FAQ' }] : []),
    ...(hasDocumentation ? [{ id: 'dokumentasi', label: 'Dokumentasi' }] : []),
  ];

  return (
    <div className="bg-surface">
      {/* Hero */}
      <section className="border-b-[3px] border-gold bg-maroon-dark text-white">
        <div className="bg-maroon-dark">
          <div className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
            <Link
              href="/program-kerja"
              className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Kembali ke Program Kerja
            </Link>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-gold px-3 py-1 text-xs font-bold text-maroon">
                    {event.category}
                  </span>
                  <EventStatusBadge status={status} />
                </div>
                <h1 className="text-white">{event.title}</h1>
                <p className="max-w-2xl text-base text-white/90">{event.tagline}</p>
                {event.note && (
                  <p className="inline-flex items-start gap-2 rounded-lg border border-gold/50 bg-white/10 px-3.5 py-2 text-xs leading-relaxed font-semibold text-white">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                    <span>{event.note}</span>
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <Calendar className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Tanggal Pelaksanaan</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold tabular-nums text-white">
                      {event.date_label || formatEventDateRangeID(event.start_date, event.end_date)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Lokasi</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">{event.location}</div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <Users className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Sasaran Peserta</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">{event.audience}</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border-4 border-gold">
                  <SmartImage
                    src={event.poster_url}
                    fallback="/images/tarts-stage.jpg"
                    alt={`Poster ${event.title}`}
                    wrapperClassName="aspect-[4/3] w-full"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EventSubNav items={subNavItems} />

      {/* Konten */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            className={`order-2 space-y-10 lg:order-1 ${
              hasRegistration ? 'lg:col-span-8' : 'lg:col-span-12'
            }`}
          >
            <Reveal>
            <div id="gambaran" className="scroll-mt-32">
              <h2 className="text-ink">Gambaran Umum Kegiatan</h2>
              <p className="mt-3 max-w-[72ch] text-base leading-relaxed text-ink-muted">
                {event.description}
              </p>
            </div>
            </Reveal>

            {event.branches.length > 0 && (
              <div id="cabang" className="scroll-mt-32 space-y-4">
                <Reveal>
                <h2 className="text-ink">Cabang Lomba</h2>
                </Reveal>
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    event.branches.length === 1
                      ? 'max-w-md'
                      : event.branches.length === 2
                        ? 'sm:grid-cols-2'
                        : 'sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {event.branches.map((branch, index) => (
                    <Reveal key={branch.id} delay={(index % 3) * 100} className="h-full">
                    <div
                      className="h-full space-y-3 rounded-2xl border border-border border-t-4 border-t-maroon bg-white p-5"
                    >
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
                        <Trophy className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-ink">{branch.name}</h3>
                      <p className="text-xs text-ink-muted">{branch.summary}</p>
                      <div className="space-y-1 border-t border-border pt-3 text-xs">
                        <div>
                          <span className="font-semibold text-ink">Peserta: </span>
                          <span className="text-ink-muted">{branch.audience}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-ink">Biaya: </span>
                          <span className="tabular-nums text-ink-muted">{branch.fee}</span>
                        </div>
                        <div className="font-semibold text-maroon">{branch.prize}</div>
                      </div>
                    </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {event.timeline.length > 0 && (
              <div id="linimasa" className="scroll-mt-32 space-y-4">
                <Reveal>
                <h2 className="text-ink">Linimasa Pelaksanaan</h2>
                </Reveal>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {event.timeline.map((step, index) => (
                    <Reveal key={step.id} delay={(index % 3) * 100} className="h-full">
                    <div
                      className="h-full space-y-2 rounded-2xl border border-border bg-surface-subtle p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-maroon text-xs font-bold tabular-nums text-gold">
                          {step.step_label}
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-maroon">
                          {step.date_range}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-ink">{step.title}</h3>
                      <p className="text-sm text-ink-muted">{step.description}</p>
                    </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {event.faqs.length > 0 && (
              <div id="faq" className="scroll-mt-32 space-y-4">
                <h2 className="text-ink">Pertanyaan yang Sering Diajukan</h2>
                <Reveal delay={100}>
                <FaqAccordion faqs={event.faqs} />
                </Reveal>
              </div>
            )}

            {hasDocumentation && (
              <Reveal>
              <div id="dokumentasi" className="scroll-mt-32">
                <h2 className="text-ink">Dokumentasi Kegiatan</h2>
                <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-border bg-surface-subtle p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
                      <FolderOpen className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-ink">Album Dokumentasi Kegiatan</h3>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        Lihat foto dan rekaman kegiatan {event.title} melalui tautan resmi panitia.
                      </p>
                    </div>
                  </div>
                  <a
                    href={event.album_url!}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonClasses('outline', 'lg', 'w-full sm:w-auto sm:shrink-0')}
                  >
                    Lihat Dokumentasi Kegiatan
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                </div>
              </div>
              </Reveal>
            )}
          </div>

          {/* Panel pendaftaran lengket: hanya tampil bila ada tautan pendaftaran atau guidebook */}
          {hasRegistration && (
            <aside className="order-1 lg:order-2 lg:col-span-4">
              <div className="sticky top-24 space-y-4 rounded-2xl border border-border border-t-4 border-t-gold bg-surface-subtle p-6">
                <h2 className="text-lg font-bold text-ink">Pendaftaran &amp; Panduan</h2>
                <p className="text-sm text-ink-muted">
                  Tautan pendaftaran dan guidebook resmi panitia HIMSI UAJY.
                </p>

                <div className="flex flex-col gap-3 pt-1">
                  {isExternalUrl(event.registration_url) && (
                    <a
                      href={event.registration_url!}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClasses('gold', 'lg', 'w-full')}
                    >
                      Daftar Sekarang
                      <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      <span className="sr-only">(membuka tab baru)</span>
                    </a>
                  )}
                  {isExternalUrl(event.guidebook_url) && (
                    <a
                      href={event.guidebook_url!}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClasses('outline', 'lg', 'w-full')}
                    >
                      <BookOpen className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                      Unduh Guidebook
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      <span className="sr-only">(membuka tab baru)</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}
