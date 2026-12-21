import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ExternalLink,
} from 'lucide-react';
import CopyLinkButton from '@/components/public/CopyLinkButton';
import Reveal from '@/components/public/Reveal';
import SmartImage from '@/components/SmartImage';
import { buttonClasses } from '@/components/ui/Button';
import { OpportunityStatusBadge } from '@/components/ui/StatusBadge';
import { OPPORTUNITY_TYPE_LABEL } from '@/lib/labels';
import { getOpportunities, getOpportunityBySlug } from '@/lib/queries/public';
import { computeOpportunityStatus } from '@/lib/status';
import { formatDeadlineDateID, formatDeadlineTimeID } from '@/lib/utils/format';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;
export const dynamicParams = true;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const opportunities = await getOpportunities();
  return opportunities.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const opportunity = await getOpportunityBySlug(slug);
  if (!opportunity) return { title: 'Pengembangan Tidak Ditemukan' };
  return createPageMetadata({
    title: opportunity.title,
    description: opportunity.summary || opportunity.description.slice(0, 160),
    path: `/peluang/${opportunity.slug}`,
    image: opportunity.poster_url,
    imageAlt: `Poster ${opportunity.title}`,
  });
}

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function PeluangDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const opportunity = await getOpportunityBySlug(slug);
  if (!opportunity) notFound();

  const status = computeOpportunityStatus(opportunity.deadline, {
    isUpcoming: opportunity.is_upcoming,
  });
  const registrationExternal = isExternalUrl(opportunity.registration_url);

  return (
    <div className="bg-surface">
      <header className="relative isolate overflow-hidden bg-maroon-dark pb-10 text-white">
        <div className="relative mx-auto max-w-[1280px] px-5 pt-8 lg:px-8">
          <Link
            href="/peluang"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            Kembali ke Daftar Pengembangan
          </Link>

          <div className="mt-5 max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-gold px-3 py-1 text-xs font-bold text-status-urgent-ink">
                {OPPORTUNITY_TYPE_LABEL[opportunity.type]}
              </span>
              <OpportunityStatusBadge status={status} />
            </div>
            <h1 className="text-white">{opportunity.title}</h1>
            <p className="max-w-[70ch] text-base leading-relaxed text-white/90">
              {opportunity.description}
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-gold" />
      </header>

      <div className="mx-auto max-w-[1280px] px-5 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border">
              <SmartImage
                src={opportunity.poster_url}
                fallback="/images/tarts-stage.jpg"
                alt={`Poster ${opportunity.title}`}
                wrapperClassName="aspect-[4/5] w-full"
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="space-y-6 lg:col-span-7">

            {status.archived && (
              <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-subtle p-4 text-sm text-ink-muted">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={2} aria-hidden="true" />
                <span>
                  Pendaftaran untuk pengembangan ini sudah ditutup pada{' '}
                  <span className="font-semibold tabular-nums text-ink">
                    {formatDeadlineDateID(opportunity.deadline)} {formatDeadlineTimeID(opportunity.deadline)}
                  </span>
                  . Data ditampilkan sebagai arsip.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface-subtle p-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-ink-muted">Penyelenggara</div>
                <div className="mt-0.5 text-sm font-bold text-ink">{opportunity.organizer}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-ink-muted">Tenggat Pendaftaran</div>
                <div className="mt-0.5 text-sm font-bold tabular-nums text-ink">
                  {formatDeadlineDateID(opportunity.deadline)}, {formatDeadlineTimeID(opportunity.deadline)}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-ink-muted">Lokasi / Format</div>
                <div className="mt-0.5 text-sm font-bold text-ink">{opportunity.location}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-ink-muted">Biaya / Kompensasi</div>
                <div className="mt-0.5 text-sm font-bold text-ink">{opportunity.fee}</div>
              </div>
            </div>

            {opportunity.benefits.length > 0 && (
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold text-ink">Manfaat &amp; Cakupan</h2>
                <ul className="space-y-2">
                  {opportunity.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-open" strokeWidth={2.2} aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {status.archived ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-lg bg-status-archived px-6 py-3 text-sm font-semibold text-status-archived-ink"
                >
                  Pendaftaran Ditutup
                </button>
              ) : registrationExternal ? (
                <a
                  href={opportunity.registration_url}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClasses('gold', 'lg', 'px-6')}
                >
                  Daftar via Google Form
                  <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              ) : (
                <p className="rounded-lg border border-border bg-surface-subtle px-4 py-3 text-xs text-ink-muted">
                  Tautan pendaftaran belum tersedia.
                </p>
              )}

              {registrationExternal && <CopyLinkButton url={opportunity.registration_url} />}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
