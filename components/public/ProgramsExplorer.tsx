'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, Info, MapPin, RotateCcw, Star } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import Reveal from '@/components/public/Reveal';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { EventStatusBadge } from '@/components/ui/StatusBadge';
import { EVENT_CATEGORIES } from '@/lib/labels';
import { computeEventStatus, type EventStatus } from '@/lib/status';
import type { EventCategory, EventItem } from '@/lib/types';
import { formatEventDateRangeID } from '@/lib/utils/format';
import { CARD_TITLE_CLASS } from '@/lib/utils/motion';
import FilterResults from './FilterResults';

type CategoryFilter = 'Semua' | EventCategory;
type StatusFilter = 'Semua' | EventStatus;

const CATEGORY_TABS: CategoryFilter[] = ['Semua', ...EVENT_CATEGORIES];

export default function ProgramsExplorer({ events }: { events: EventItem[] }) {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua');

  const withStatus = useMemo(
    () =>
      [...events]
        .sort((a, b) => {
          const featured = Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured));
          if (featured !== 0) return featured;
          if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
          return a.start_date.localeCompare(b.start_date);
        })
        .map((event) => ({
          event,
          status: computeEventStatus(event.start_date, event.end_date),
        })),
    [events],
  );

  const filtered = withStatus.filter(({ event, status }) => {
    const matchCategory = category === 'Semua' || event.category === category;
    const matchStatus = statusFilter === 'Semua' || status === statusFilter;
    return matchCategory && matchStatus;
  });

  const hasFilter = category !== 'Semua' || statusFilter !== 'Semua';

  return (
    <div className="space-y-8">
      <Reveal>
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-subtle p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div
          role="group"
          aria-label="Filter kategori program kerja"
          className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 sm:pb-0"
        >
          {CATEGORY_TABS.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                aria-pressed={active}
                type="button"
                onClick={() => setCategory(item)}
                className={`min-h-11 shrink-0 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? 'bg-maroon text-white' : 'text-ink-muted hover:bg-white hover:text-ink'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex w-full items-center gap-2 border-t border-border pt-3 sm:w-auto sm:shrink-0 sm:border-t-0 sm:pt-0">
          <label htmlFor="event-status-filter" className="shrink-0 text-xs font-semibold text-ink-muted">
            Status
          </label>
          <select
            id="event-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="min-h-11 w-full flex-1 rounded-lg border border-border bg-white px-3 py-1.5 text-sm font-medium text-ink sm:w-auto sm:min-w-[10rem]"
          >
            <option value="Semua">Semua Status</option>
            <option value="Akan Datang">Akan Datang</option>
            <option value="Berlangsung">Berlangsung</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>
      </Reveal>

      {filtered.length === 0 ? (
        <EmptyState
          title="Belum ada program kerja pada filter ini"
          description="Coba ubah kategori atau status untuk melihat agenda HIMSI UAJY lainnya."
          action={
            hasFilter ? (
              <button
                type="button"
                onClick={() => {
                  setCategory('Semua');
                  setStatusFilter('Semua');
                }}
                className={buttonClasses('maroon')}
              >
                <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Atur Ulang Filter
              </button>
            ) : undefined
          }
        />
      ) : (
        <FilterResults resultsKey={`${category}-${statusFilter}`} className="space-y-4">
          <p aria-live="polite" className="text-xs font-semibold tabular-nums text-ink-muted">
            {filtered.length} program kerja ditampilkan
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ event, status }, index) => (
            <Reveal key={event.id} delay={(index % 3) * 100} className="h-full">
            <article
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                event.is_featured
                  ? 'border-amber-400/80 shadow-lg shadow-amber-900/10 ring-1 ring-amber-400/70 hover:border-amber-500'
                  : 'border-border shadow-none hover:border-maroon/40'
              }`}
            >
              <Link
                href={`/program-kerja/${event.slug}`}
                className="relative block"
                tabIndex={-1}
                aria-hidden="true"
              >
                <SmartImage
                  src={event.poster_url}
                  fallback="/images/tarts-stage.jpg"
                  alt=""
                  wrapperClassName="aspect-[16/10] w-full"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {event.is_featured && (
                  <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-ink shadow-sm ring-1 ring-amber-500/40">
                    <Star className="h-3.5 w-3.5 fill-amber-900 text-amber-900" strokeWidth={2} aria-hidden="true" />
                    Unggulan
                  </span>
                )}
                <span aria-hidden="true" className="card-accent card-accent-bottom" />
              </Link>
              <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-maroon-tint px-2.5 py-1 text-xs font-semibold text-maroon">
                      {event.category}
                    </span>
                    <EventStatusBadge status={status} />
                  </div>
                  <h2 className={`text-xl font-bold text-ink ${CARD_TITLE_CLASS}`}>
                    <Link href={`/program-kerja/${event.slug}`} className="text-inherit">
                      {event.title}
                    </Link>
                  </h2>
                  <p className="line-clamp-2 text-sm text-ink-muted">{event.summary}</p>
                  {event.note && (
                    <p className="flex items-start gap-1.5 rounded-lg border border-maroon/10 bg-maroon-tint px-3 py-2 text-xs leading-relaxed font-medium text-maroon">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{event.note}</span>
                    </p>
                  )}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="h-4 w-4 shrink-0 text-maroon" strokeWidth={1.8} aria-hidden="true" />
                      {event.date_label || formatEventDateRangeID(event.start_date, event.end_date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0 text-maroon" strokeWidth={1.8} aria-hidden="true" />
                      {event.location}
                    </span>
                  </div>
                </div>
                <div className="mt-auto pt-2">
                  <Link
                    href={`/program-kerja/${event.slug}`}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
          </div>
        </FilterResults>
      )}
    </div>
  );
}
