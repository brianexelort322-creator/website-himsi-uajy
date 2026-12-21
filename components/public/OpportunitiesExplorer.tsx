'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ExternalLink,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import Reveal from '@/components/public/Reveal';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { OpportunityStatusBadge } from '@/components/ui/StatusBadge';
import { OPPORTUNITY_TYPE_LABEL } from '@/lib/labels';
import { computeOpportunityStatus } from '@/lib/status';
import type { Opportunity, OpportunityType } from '@/lib/types';
import { formatDeadlineDateID } from '@/lib/utils/format';
import { CARD_TITLE_CLASS } from '@/lib/utils/motion';
import FilterResults from './FilterResults';

type TypeFilter = 'semua' | OpportunityType;
type StatusFilter = 'semua' | 'buka' | 'segera' | 'tutup';

const TYPE_TABS: { value: TypeFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'lomba', label: 'Lomba' },
  { value: 'magang', label: 'Magang' },
  { value: 'open_recruitment', label: 'Open Recruitment' },
];

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

export default function OpportunitiesExplorer({
  opportunities,
}: {
  opportunities: Opportunity[];
}) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('semua');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('semua');
  const [search, setSearch] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const withStatus = useMemo(
    () =>
      opportunities.map((item) => ({
        item,
        status: computeOpportunityStatus(item.deadline, { isUpcoming: item.is_upcoming }),
      })),
    [opportunities],
  );

  const counts = useMemo(() => {
    const active = withStatus.filter(({ status }) => !status.archived);
    return {
      semua: active.length,
      lomba: active.filter(({ item }) => item.type === 'lomba').length,
      magang: active.filter(({ item }) => item.type === 'magang').length,
      open_recruitment: active.filter(({ item }) => item.type === 'open_recruitment').length,
    } satisfies Record<TypeFilter, number>;
  }, [withStatus]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return withStatus
      .filter(({ item, status }) => {
        const matchType = typeFilter === 'semua' || item.type === typeFilter;
        const matchQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.organizer.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q);
        const matchStatus =
          statusFilter === 'semua' ||
          (statusFilter === 'buka' && ['buka', 'urgensi', 'kritis'].includes(status.kind)) ||
          (statusFilter === 'segera' && status.kind === 'segera') ||
          (statusFilter === 'tutup' && status.kind === 'tutup');
        return matchType && matchQuery && matchStatus;
      })
      .sort(
        (a, b) => new Date(a.item.deadline).getTime() - new Date(b.item.deadline).getTime(),
      );
  }, [withStatus, typeFilter, statusFilter, search]);

  const activeItems = filtered.filter(({ status }) => !status.archived);
  const archivedItems = filtered.filter(({ status }) => status.archived);
  const spotlight = activeItems[0];
  const gridItems = activeItems.slice(1);

  const hasFilter = typeFilter !== 'semua' || statusFilter !== 'semua' || search.trim() !== '';

  const resetFilters = () => {
    setTypeFilter('semua');
    setStatusFilter('semua');
    setSearch('');
  };

  return (
    <div className="space-y-10">
      {/* Bilah filter terpadu */}
      <Reveal>
      <div className="rounded-2xl border border-border bg-surface-subtle p-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Filter tipe pengembangan"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
            >
              {TYPE_TABS.map((tab) => {
                const active = typeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    aria-pressed={active}
                    type="button"
                    onClick={() => setTypeFilter(tab.value)}
                    className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-maroon text-white'
                        : 'text-ink-muted hover:bg-white hover:text-ink'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        active ? 'bg-gold text-maroon' : 'bg-white text-ink-muted'
                      }`}
                    >
                      {counts[tab.value]}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-label="Tampilkan filter pencarian"
              aria-expanded={mobileFiltersOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-ink lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div
            className={`${
              mobileFiltersOpen ? 'flex' : 'hidden'
            } flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex`}
          >
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul atau penyelenggara..."
                aria-label="Cari pengembangan"
                className="min-h-11 w-full rounded-lg border border-border bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter status pengembangan"
              className="min-h-11 rounded-lg border border-border bg-white px-3 py-1.5 text-sm font-medium text-ink"
            >
              <option value="semua">Status: Semua</option>
              <option value="buka">Status: Buka</option>
              <option value="segera">Status: Segera</option>
              <option value="tutup">Status: Tutup</option>
            </select>

            <p className="px-1 text-xs font-semibold text-ink-muted">
              Urutan: Tenggat Terdekat
            </p>
          </div>
        </div>
      </div>
      </Reveal>

      {activeItems.length === 0 && archivedItems.length === 0 ? (
        <EmptyState
          title="Tidak ada pengembangan yang cocok"
          description="Coba kata kunci lain atau kembalikan filter tipe dan status ke Semua."
          action={
            hasFilter ? (
              <button type="button" onClick={resetFilters} className={buttonClasses('maroon')}>
                <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Atur Ulang Filter
              </button>
            ) : undefined
          }
        />
      ) : (
        <FilterResults resultsKey={`${typeFilter}-${statusFilter}`} className="space-y-10">
          {activeItems.length > 0 && (
            <div className="space-y-6">
              <Reveal>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-ink">Tenggat Terdekat</h2>
                <span aria-live="polite" className="text-xs font-semibold tabular-nums text-ink-muted">
                  {activeItems.length} Pengembangan Aktif
                </span>
              </div>
              </Reveal>

              {spotlight && (
                <Reveal>
                <article className="group relative overflow-hidden rounded-2xl border border-border bg-white">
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
                            {OPPORTUNITY_TYPE_LABEL[spotlight.item.type]}
                          </span>
                          <OpportunityStatusBadge status={spotlight.status} />
                        </div>
                        <h3 className={`text-xl font-bold text-ink sm:text-2xl ${CARD_TITLE_CLASS}`}>
                          <Link
                            href={`/peluang/${spotlight.item.slug}`}
                            className="text-inherit"
                          >
                            {spotlight.item.title}
                          </Link>
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {spotlight.item.summary}
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-ink-muted">
                          <span className="font-semibold text-ink">{spotlight.item.organizer}</span>
                          <span className="tabular-nums">
                            Tenggat: {formatDeadlineDateID(spotlight.item.deadline)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-maroon" strokeWidth={2} aria-hidden="true" />
                            {spotlight.item.location}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-ink">
                            <Wallet className="h-3.5 w-3.5 text-maroon" strokeWidth={2} aria-hidden="true" />
                            {spotlight.item.fee}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={`/peluang/${spotlight.item.slug}`}
                          className={buttonClasses('gold', 'md', 'px-5')}
                        >
                          Lihat Detail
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
                </Reveal>
              )}

              {gridItems.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-border bg-white">
                  <ol className="divide-y divide-border">
                    {gridItems.map(({ item, status }, index) => (
                      <li
                        key={item.id}
                        className="group relative p-5 transition-colors duration-200 hover:bg-surface-subtle sm:p-6"
                      >
                        <span aria-hidden="true" className="card-accent" />
                        <Reveal delay={(index % 3) * 100}>
                        <div className="grid grid-cols-[auto,minmax(0,1fr)] items-start gap-4 sm:grid-cols-[auto,minmax(0,1fr),auto] sm:items-center sm:gap-6">
                          <span
                            aria-hidden="true"
                            className="font-display text-2xl font-extrabold leading-none tabular-nums text-maroon/25 sm:text-3xl"
                          >
                            {String(index + 2).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-semibold text-maroon">
                                {OPPORTUNITY_TYPE_LABEL[item.type]}
                              </span>
                              <OpportunityStatusBadge status={status} />
                            </div>
                            <h3 className={`text-lg font-bold text-ink ${CARD_TITLE_CLASS}`}>
                              <Link
                                href={`/peluang/${item.slug}`}
                                className="text-inherit"
                              >
                                {item.title}
                              </Link>
                            </h3>
                            <p className="line-clamp-2 text-sm text-ink-muted">{item.summary}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                              <span className="font-semibold text-ink">{item.organizer}</span>
                              <span className="tabular-nums">
                                Tenggat {formatDeadlineDateID(item.deadline)}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin
                                  className="h-3.5 w-3.5 text-maroon"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                {item.location}
                              </span>
                            </div>
                          </div>
                          <Link
                            href={`/peluang/${item.slug}`}
                            className="hidden min-h-11 items-center px-1 text-sm font-semibold text-maroon hover:text-maroon-dark sm:inline-flex"
                          >
                            Lihat Detail
                          </Link>
                        </div>
                        </Reveal>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {archivedItems.length > 0 && (
            <Reveal>
            <div className="rounded-2xl border border-border bg-surface-subtle p-5 sm:p-6">
              <button
                type="button"
                aria-expanded={archiveOpen}
                onClick={() => setArchiveOpen((v) => !v)}
                className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
              >
                <div>
                  <h2 className="text-lg font-bold text-ink">
                    Arsip (Sudah Tutup): {archivedItems.length} Item
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Info pengembangan yang telah melewati tenggat pendaftaran otomatis dipindahkan ke arsip.
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-muted transition-[transform,rotate] duration-200 ${
                    archiveOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>

              {archiveOpen && (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {archivedItems.map(({ item, status }) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-white p-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-surface-subtle px-2 py-0.5 text-xs font-semibold text-ink-muted">
                            {OPPORTUNITY_TYPE_LABEL[item.type]}
                          </span>
                          <OpportunityStatusBadge status={status} />
                        </div>
                        <h3 className="text-base font-bold text-ink">{item.title}</h3>
                        <p className="text-xs text-ink-muted">
                          {item.organizer}, tenggat {formatDeadlineDateID(item.deadline)}
                        </p>
                      </div>
                      <Link
                        href={`/peluang/${item.slug}`}
                        className="inline-flex min-h-11 w-fit items-center gap-1.5 text-xs font-semibold text-maroon hover:underline"
                      >
                        Lihat Arsip Detail
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </Reveal>
          )}
        </FilterResults>
      )}
    </div>
  );
}
