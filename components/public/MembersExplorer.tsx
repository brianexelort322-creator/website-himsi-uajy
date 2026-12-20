'use client';

import { useMemo, useState } from 'react';
import { Camera, Users } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { DIVISION_DESCRIPTION, DIVISION_KEYS, DIVISION_NAME } from '@/lib/labels';
import type { DivisionKey, Member } from '@/lib/types';

type DivisionFilter = 'Semua' | DivisionKey;

const TABS: DivisionFilter[] = ['Semua', ...DIVISION_KEYS];

export default function MembersExplorer({ members }: { members: Member[] }) {
  const [activeDivision, setActiveDivision] = useState<DivisionFilter>('Semua');

  const filtered = useMemo(
    () =>
      members
        .filter((member) => activeDivision === 'Semua' || member.division === activeDivision)
        .sort((a, b) => a.sort_order - b.sort_order),
    [members, activeDivision],
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-ink">Daftar Pengurus Kabinet</h2>
          <p className="mt-1 text-sm text-ink-muted">
            {activeDivision === 'Semua'
              ? 'Seluruh pengurus aktif kabinet.'
              : DIVISION_DESCRIPTION[activeDivision]}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
          <Users className="h-4 w-4 text-maroon" strokeWidth={2} aria-hidden="true" />
          <span className="tabular-nums">{filtered.length} Pengurus Ditampilkan</span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter divisi pengurus"
        className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto rounded-xl border border-border bg-surface-subtle p-1.5"
      >
        {TABS.map((division) => {
          const active = activeDivision === division;
          return (
            <button
              key={division}
              role="tab"
              aria-label={
                division === 'Semua' ? 'Semua' : `${DIVISION_NAME[division]} (${division})`
              }
              aria-selected={active}
              type="button"
              onClick={() => setActiveDivision(division)}
              className={`min-h-11 shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                active ? 'bg-maroon text-white' : 'text-ink-muted hover:bg-white hover:text-ink'
              }`}
            >
              {division}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface-subtle px-6 py-10 text-center text-sm text-ink-muted">
          Belum ada data pengurus untuk divisi ini.
        </div>
      ) : (
        <div className="group/grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((member) => (
            <article
              key={member.id}
              className="group/card flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-[opacity,border-color] duration-300 hover:border-maroon/40 group-hover/grid:opacity-[0.78] group-hover/grid:hover:opacity-100 motion-reduce:transition-none"
            >
              {/* Foto: keadaan normal sedikit desaturated + tint maroon tipis; hover menampilkan warna asli */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-subtle">
                <SmartImage
                  src={member.photo_url}
                  fallback="/images/workshop-uiux.jpg"
                  alt={`${member.name} — ${member.position}`}
                  wrapperClassName="absolute inset-0"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out group-hover/card:opacity-0 motion-reduce:transition-none"
                >
                  <SmartImage
                    src={member.photo_url}
                    fallback="/images/workshop-uiux.jpg"
                    alt=""
                    wrapperClassName="absolute inset-0"
                    className="[filter:saturate(0.75)]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-maroon/10 mix-blend-multiply" />
                </div>

                {/* Bar info tipis semi-transparan yang meluncur naik saat hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between gap-2 bg-maroon-dark/75 px-3 py-2.5 text-white backdrop-blur-md transition-[transform,translate] duration-300 ease-out group-hover/card:translate-y-0 group-focus-within/card:translate-y-0 motion-reduce:transition-none"
                >
                  {member.instagram_url ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                      <Camera className="h-4 w-4" strokeWidth={1.9} />
                      Instagram
                    </span>
                  ) : (
                    <span className="truncate text-xs font-medium text-white/95">
                      {member.position}
                    </span>
                  )}
                  <span className="shrink-0 rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-maroon">
                    {member.division}
                  </span>
                </div>
              </div>

              <div className="space-y-1 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-maroon-tint px-2 py-0.5 text-[11px] font-bold text-maroon">
                    {member.division}
                  </span>
                  <span className="text-xs tabular-nums text-ink-muted">{member.batch}</span>
                </div>
                <h3 className="pt-1 text-base font-bold text-ink">{member.name}</h3>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-ink-muted">{member.position}</p>
                  {member.instagram_url && (
                    <a
                      href={member.instagram_url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Instagram ${member.name}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-maroon hover:text-maroon-dark"
                    >
                      <Camera className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
