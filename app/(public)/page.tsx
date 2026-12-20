import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CalendarCheck,
  CalendarDays,
  ExternalLink,
  Info,
  MapPin,
  MessageSquarePlus,
  Pin,
  ShoppingBag,
} from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import HeroSlideshow from '@/components/public/HeroSlideshow';
import HeroTextFx from '@/components/public/HeroTextFx';
import Reveal from '@/components/public/Reveal';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { EventStatusBadge, OpportunityStatusBadge } from '@/components/ui/StatusBadge';
import OpportunityCard from '@/components/public/OpportunityCard';
import {
  getAnnouncements,
  getEvents,
  getExamSchedules,
  getNews,
  getOpportunities,
  getSiteSettings,
} from '@/lib/queries/public';
import { computeEventStatus, computeOpportunityStatus } from '@/lib/status';
import {
  formatDeadlineDateID,
  formatEventDateRangeID,
} from '@/lib/utils/format';
import { CARD_ARROW_CLASS, CARD_TITLE_CLASS } from '@/lib/utils/motion';

export const revalidate = 300;

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function HomePage() {
  const [settings, announcements, opportunities, events, news, exams] = await Promise.all([
    getSiteSettings(),
    getAnnouncements(),
    getOpportunities(),
    getEvents(),
    getNews(),
    getExamSchedules(),
  ]);

  const s = settings;

  const pinned = announcements.find((a) => a.pinned) ?? announcements[0] ?? null;
  const otherAnnouncements = pinned
    ? announcements.filter((a) => a.id !== pinned.id).slice(0, 3)
    : [];

  const openOpportunities = opportunities
    .map((item) => ({
      item,
      status: computeOpportunityStatus(item.deadline, { isUpcoming: item.is_upcoming }),
    }))
    .filter(({ status }) => !status.archived);
  const activeOpportunities = openOpportunities.slice(0, 4);
  const spotlight = activeOpportunities[0];
  const gridOpps = activeOpportunities.slice(1);

  const heroStats = [
    { label: 'Peluang aktif', value: openOpportunities.length },
    { label: 'Program kerja', value: events.length },
    { label: 'Berita & prestasi', value: news.length },
  ].filter((stat) => stat.value > 0);

  const featured = events.filter((e) => e.is_featured);
  const eventPool = featured.length > 0 ? featured : events;
  const mainEvent = eventPool[0] ?? null;
  const secondaryEvents = eventPool.slice(1, 3);

  const latestNews = news.slice(0, 3);

  const todayISO = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
  const upcomingExams = exams.filter((exam) => exam.exam_date >= todayISO);
  const nextExamType = upcomingExams[0]?.exam_type ?? null;
  const nextExamGroup = nextExamType
    ? upcomingExams.filter((exam) => exam.exam_type === nextExamType)
    : [];
  const firstNextExam = nextExamGroup[0];
  const lastNextExam = nextExamGroup[nextExamGroup.length - 1];
  const examCourseCount = new Set(
    (upcomingExams.length > 0 ? upcomingExams : exams).map((exam) => exam.course_code),
  ).size;
  const examSummary = [
    {
      icon: CalendarDays,
      label: 'Periode Ujian',
      value:
        nextExamType && firstNextExam && lastNextExam
          ? `${nextExamType} · ${formatEventDateRangeID(firstNextExam.exam_date, lastNextExam.exam_date)}`
          : 'Belum dijadwalkan',
    },
    {
      icon: BookOpen,
      label: 'Jumlah Mata Kuliah',
      value: examCourseCount > 0 ? `${examCourseCount} mata kuliah` : 'Belum tersedia',
    },
    {
      icon: CalendarCheck,
      label: 'Status Jadwal',
      value: upcomingExams.length > 0 ? 'Terbit & terverifikasi' : 'Belum tersedia',
    },
  ];

  const aspirasiExternal = isExternalUrl(s.aspirasi_form_url);
  const quickLinks = [
    {
      label: 'Jadwal Ujian',
      hint: 'UTS, UAS & Tautan Prodi',
      icon: BookOpen,
      href: '/akademik',
      external: false,
    },
    {
      label: 'Info Peluang',
      hint: 'Lomba, Magang & Oprec',
      icon: Briefcase,
      href: '/peluang',
      external: false,
    },
    {
      label: 'Form Aspirasi',
      hint: 'Saluran resmi Google Form',
      icon: MessageSquarePlus,
      href: aspirasiExternal ? s.aspirasi_form_url : '/kontak',
      external: aspirasiExternal,
    },
    {
      label: 'Merchandise',
      hint: 'Korsa & Pre-Order HIMSI',
      icon: ShoppingBag,
      href: '/merchandise',
      external: false,
    },
  ];

  const heroWords = s.hero_title.split(/\s+/).filter(Boolean);

  const hasContent =
    announcements.length > 0 ||
    activeOpportunities.length > 0 ||
    events.length > 0 ||
    news.length > 0;

  return (
    <div className="bg-surface">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-maroon text-white">
        <HeroSlideshow />
        <HeroTextFx className="relative z-10 mx-auto flex min-h-[560px] max-w-[1280px] items-center px-5 pb-36 pt-14 lg:min-h-[640px] lg:px-8 lg:pb-40 lg:pt-20">
          <div className="w-full space-y-7 lg:max-w-[58%]">
              <p className="animate-fade-up animate-delay-1 inline-flex items-center rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-status-urgent-ink sm:text-xs">
                Periode Kepengurusan {s.period_label}
              </p>

              <h1 className="max-w-2xl text-white">
                {heroWords.map((word, index) => (
                  <span key={`${word}-${index}`} className="hero-word-mask">
                    <span
                      className="hero-word-inner"
                      style={{ animationDelay: `${index * 80}ms` }}
                    >
                      {word}
                      {index < heroWords.length - 1 ? '\u00A0' : ''}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="animate-fade-up animate-delay-3 max-w-xl text-base leading-relaxed text-white sm:text-lg">
                {s.hero_subtitle}
              </p>

              <div className="animate-fade-up animate-delay-4 flex flex-wrap items-center gap-3">
                <Link href="/peluang" className={buttonClasses('gold', 'lg', 'px-6')}>
                  Jelajahi Peluang
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>
                <Link href="/program-kerja" className={buttonClasses('outline-light', 'lg', 'px-6')}>
                  Lihat Program Kerja
                </Link>
              </div>

              {heroStats.length > 0 && (
                <dl className="animate-fade-up animate-delay-5 grid max-w-lg grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-5">
                  {heroStats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`flex flex-col-reverse ${index === 0 ? 'pr-3 sm:pr-4' : 'px-3 sm:px-4'}`}
                    >
                      <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-wide text-white/80 sm:text-xs">
                        {stat.label}
                      </dt>
                      <dd className="font-display text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
          </div>
        </HeroTextFx>
      </section>

      {/* 4 pintasan cepat */}
      <section className="relative z-10 mx-auto -mt-10 max-w-[1280px] px-5 sm:-mt-12 lg:-mt-14 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            const inner = (
              <>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold text-maroon">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink">{item.label}</span>
                  <span className="block text-xs text-ink-muted">{item.hint}</span>
                </span>
                {item.external ? (
                  <ExternalLink className="h-4 w-4 shrink-0 text-maroon" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-maroon transition-[translate,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </>
            );
            const className =
              'group flex min-h-11 items-center gap-3.5 rounded-2xl border border-border bg-white p-4 text-left shadow-[0_10px_30px_-14px_rgba(67,0,0,0.22)] transition-[transform,translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_36px_-14px_rgba(67,0,0,0.3)]';
            return item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={className}
              >
                {inner}
                <span className="sr-only">(membuka tab baru)</span>
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={className}>
                {inner}
              </Link>
            );
          })}
          </div>
        </Reveal>
      </section>

      {/* Spanduk Open Recruitment (hanya bila sakelar admin aktif) */}
      {s.show_oprec_banner && s.oprec_title && (
        <section className="mx-auto max-w-[1280px] px-5 pt-14 lg:px-8 lg:pt-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark p-6 text-white shadow-xl ring-1 ring-white/10 sm:p-8">
              <div aria-hidden="true" className="bg-hero-grid absolute inset-0" />
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gold" />
              <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-8">
                {s.oprec_deadline && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-status-urgent-ink">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    <span className="tabular-nums">
                      Tenggat {formatDeadlineDateID(s.oprec_deadline)}
                    </span>
                  </span>
                )}
                <h2 className="text-2xl font-bold text-white">{s.oprec_title}</h2>
                <p className="text-sm text-white/90">{s.oprec_description}</p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                {isExternalUrl(s.oprec_cta_url) ? (
                  <a
                    href={s.oprec_cta_url}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonClasses('gold', 'lg', 'w-full px-5 lg:w-auto')}
                  >
                    {s.oprec_cta_label || 'Daftar Sekarang'}
                    <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                ) : (
                  <Link
                    href={s.oprec_cta_url || '/peluang'}
                    className={buttonClasses('gold', 'lg', 'w-full px-5 lg:w-auto')}
                  >
                    {s.oprec_cta_label || 'Daftar Sekarang'}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                )}
              </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Pengumuman tersemat */}
      {pinned && (
        <section>
          <Reveal className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-ink">Pengumuman Prodi &amp; Organisasi</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Informasi resmi terbaru untuk seluruh mahasiswa Sistem Informasi UAJY.
              </p>
            </div>
            <Link
              href="/akademik"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              Lihat Portal Akademik
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              className={`flex flex-col justify-between gap-6 rounded-2xl border border-border bg-maroon-tint p-6 ${
                otherAnnouncements.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-white">
                    <Pin className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                    Pengumuman Utama
                  </span>
                  <span className="text-xs font-medium tabular-nums text-ink-muted">
                    {formatDeadlineDateID(pinned.published_at)}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink">{pinned.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{pinned.summary}</p>
              </div>

              <dl className="grid gap-3 rounded-xl border border-maroon/10 bg-white/70 p-4">
                {examSummary.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-maroon ring-1 ring-maroon/10">
                        <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                          {row.label}
                        </dt>
                        <dd className="text-sm font-semibold text-ink">{row.value}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              {pinned.action_label && pinned.action_url && (
                <div className="mt-5">
                  {isExternalUrl(pinned.action_url) ? (
                    <a
                      href={pinned.action_url}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClasses('maroon', 'md')}
                    >
                      {pinned.action_label}
                      <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={pinned.action_url} className={buttonClasses('maroon', 'md')}>
                      {pinned.action_label}
                      <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            {otherAnnouncements.length > 0 && (
              <div className="flex flex-col gap-3 lg:col-span-6">
                {otherAnnouncements.map((item) => (
                  <div
                    key={item.id}
                    className="group relative flex-1 overflow-hidden space-y-1.5 rounded-2xl border border-border bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-maroon/25 hover:shadow-[0_14px_28px_-16px_rgba(67,0,0,0.28)] sm:p-5"
                  >
                    <span aria-hidden="true" className="card-accent" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-semibold text-maroon">
                        {item.category}
                      </span>
                      <span className="text-xs tabular-nums text-ink-muted">
                        {formatDeadlineDateID(item.published_at)}
                      </span>
                    </div>
                    <h3 className={`text-base font-semibold text-ink ${CARD_TITLE_CLASS}`}>
                      {item.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-ink-muted">{item.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          </Reveal>
        </section>
      )}

      {/* Tenggat terdekat */}
      {spotlight && (
        <section className="border-y border-border bg-surface-subtle">
          <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-ink">Peluang dengan Tenggat Terdekat</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Lomba teknologi, program magang industri, dan rekrutmen terbuka yang sedang
                  berlangsung.
                </p>
              </div>
              <Link href="/peluang" className={buttonClasses('outline', 'md')}>
                Semua Peluang
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            <article className="group relative mb-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
              <span aria-hidden="true" className="card-accent" />
              <div className="grid grid-cols-1 md:grid-cols-12">
                <Link
                  href={`/peluang/${spotlight.item.slug}`}
                  className="block md:col-span-5"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <SmartImage
                    src={spotlight.item.poster_url}
                    fallback="/images/tarts-stage.jpg"
                    alt=""
                    wrapperClassName="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-full"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </Link>
                <div className="flex flex-col justify-between gap-4 p-6 sm:p-7 md:col-span-7">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-maroon-tint px-2.5 py-1 text-xs font-semibold text-maroon">
                        {spotlight.item.type === 'lomba'
                          ? 'Lomba'
                          : spotlight.item.type === 'magang'
                            ? 'Magang'
                            : 'Open Recruitment'}
                      </span>
                      <OpportunityStatusBadge status={spotlight.status} />
                    </div>
                    <h3 className={`text-xl font-bold text-ink sm:text-2xl ${CARD_TITLE_CLASS}`}>
                      <Link href={`/peluang/${spotlight.item.slug}`} className="text-inherit">
                        {spotlight.item.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {spotlight.item.summary}
                    </p>
                    <div className="grid grid-cols-1 gap-3 pt-2 text-xs text-ink-muted sm:grid-cols-3">
                      <div>
                        <span className="block font-semibold text-ink">Penyelenggara</span>
                        <span>{spotlight.item.organizer}</span>
                      </div>
                      <div>
                        <span className="block font-semibold text-ink">Tenggat</span>
                        <span className="tabular-nums">
                          {formatDeadlineDateID(spotlight.item.deadline)}
                        </span>
                      </div>
                      <div>
                        <span className="block font-semibold text-ink">Lokasi &amp; Biaya</span>
                        <span>{spotlight.item.fee}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/peluang/${spotlight.item.slug}`}
                      className={buttonClasses('gold', 'md', 'px-5')}
                    >
                      Lihat Detail Peluang
                      <ArrowRight
                        className={`h-4 w-4 ${CARD_ARROW_CLASS}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                    {isExternalUrl(spotlight.item.registration_url) && (
                      <a
                        href={spotlight.item.registration_url}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonClasses('outline', 'md')}
                      >
                        Daftar via Google Form
                        <ExternalLink className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        <span className="sr-only">(membuka tab baru)</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>

            {gridOpps.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  gridOpps.length === 1
                    ? 'max-w-md'
                    : gridOpps.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {gridOpps.map(({ item }) => (
                  <OpportunityCard key={item.id} opportunity={item} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Program kerja & event unggulan */}
      {mainEvent && (
        <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-ink">Program Kerja &amp; Event Unggulan</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Agenda strategis HIMSI UAJY yang terbuka untuk mahasiswa dan publik.
              </p>
            </div>
            <Link
              href="/program-kerja"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              Semua Program Kerja
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-maroon/40 ${
                secondaryEvents.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              }`}
            >
              <Link
                href={`/program-kerja/${mainEvent.slug}`}
                className="relative block"
                tabIndex={-1}
                aria-hidden="true"
              >
                <SmartImage
                  src={mainEvent.poster_url}
                  fallback="/images/tarts-stage.jpg"
                  alt=""
                  wrapperClassName={`w-full ${secondaryEvents.length > 0 ? 'aspect-[16/10]' : 'aspect-video'}`}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <span aria-hidden="true" className="card-accent card-accent-bottom" />
              </Link>
              <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-maroon-tint px-2.5 py-1 text-xs font-semibold text-maroon">
                      {mainEvent.category}
                    </span>
                    <EventStatusBadge
                      status={computeEventStatus(mainEvent.start_date, mainEvent.end_date)}
                    />
                  </div>
                  <h3 className={`text-2xl font-bold text-ink ${CARD_TITLE_CLASS}`}>
                    <Link
                      href={`/program-kerja/${mainEvent.slug}`}
                      className="text-inherit"
                    >
                      {mainEvent.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{mainEvent.summary}</p>
                  {mainEvent.note && (
                    <p className="flex items-start gap-1.5 rounded-lg border border-maroon/10 bg-maroon-tint px-3 py-2 text-xs leading-relaxed font-medium text-maroon">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{mainEvent.note}</span>
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 pt-1 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="h-4 w-4 text-maroon" strokeWidth={1.8} aria-hidden="true" />
                      {mainEvent.date_label || formatEventDateRangeID(mainEvent.start_date, mainEvent.end_date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-maroon" strokeWidth={1.8} aria-hidden="true" />
                      {mainEvent.location}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/program-kerja/${mainEvent.slug}`}
                    className={buttonClasses('gold', 'md', 'px-5')}
                  >
                    Lihat Detail Kegiatan
                    <ArrowRight className={`h-4 w-4 ${CARD_ARROW_CLASS}`} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {secondaryEvents.length > 0 && (
              <div className="flex flex-col gap-6 lg:col-span-5">
                {secondaryEvents.map((event) => (
                  <article
                    key={event.id}
                    className="flex flex-1 flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-sm transition-colors hover:border-maroon/40"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-semibold text-maroon">
                          {event.category}
                        </span>
                        <EventStatusBadge
                          status={computeEventStatus(event.start_date, event.end_date)}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-ink">
                        <Link
                          href={`/program-kerja/${event.slug}`}
                          className="hover:text-maroon"
                        >
                          {event.title}
                        </Link>
                      </h3>
                      <p className="line-clamp-2 text-sm text-ink-muted">{event.summary}</p>
                      {event.note && (
                        <p className="flex items-start gap-1.5 rounded-lg border border-maroon/10 bg-maroon-tint px-2.5 py-1.5 text-xs leading-relaxed font-medium text-maroon">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span>{event.note}</span>
                        </p>
                      )}
                      <div className="text-xs tabular-nums text-ink-muted">
                        {event.date_label || formatEventDateRangeID(event.start_date, event.end_date)} — {event.location}
                      </div>
                    </div>
                    <div className="mt-4">
                      <Link
                        href={`/program-kerja/${event.slug}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
                      >
                        Lihat Detail Event
                        <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Berita terbaru */}
      {latestNews.length > 0 && (
        <section className="border-t border-border bg-surface-subtle">
          <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-ink">Berita &amp; Dokumentasi Terbaru</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Liputan kegiatan, prestasi mahasiswa, dan rilis resmi HIMSI UAJY.
                </p>
              </div>
              <Link
                href="/berita"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
              >
                Semua Berita
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                latestNews.length === 1
                  ? 'max-w-md'
                  : latestNews.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
              }`}
            >
              {latestNews.map((item) => (
                <article
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-colors duration-200 hover:border-maroon/40"
                >
                  <span aria-hidden="true" className="card-accent" />
                  <Link href={`/berita/${item.slug}`} tabIndex={-1} aria-hidden="true">
                    <SmartImage
                      src={item.cover_url}
                      fallback="/images/workshop-uiux.jpg"
                      alt=""
                      wrapperClassName="aspect-video w-full"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 font-semibold text-maroon">
                          {item.category}
                        </span>
                        <span className="tabular-nums text-ink-muted">
                          {formatDeadlineDateID(item.published_at)}
                        </span>
                      </div>
                      <h3 className={`line-clamp-2 text-lg font-bold text-ink ${CARD_TITLE_CLASS}`}>
                        <Link href={`/berita/${item.slug}`} className="text-inherit">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="line-clamp-2 text-sm text-ink-muted">{item.excerpt}</p>
                    </div>
                    <Link
                      href={`/berita/${item.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
                    >
                      Baca Artikel
                      <ArrowRight
                        className={`h-4 w-4 ${CARD_ARROW_CLASS}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {!hasContent && (
        <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8">
          <EmptyState
            title="Konten beranda sedang disiapkan"
            description="Pengurus HIMSI UAJY belum menayangkan pengumuman, peluang, program kerja, atau berita. Silakan kembali lagi nanti."
          />
        </section>
      )}
    </div>
  );
}
