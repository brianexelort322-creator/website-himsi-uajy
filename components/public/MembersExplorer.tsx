'use client';

import { useMemo, useState } from 'react';
import { Camera, Users } from 'lucide-react';
import MemberPhotoSlider from '@/components/public/MemberPhotoSlider';
import Reveal from '@/components/public/Reveal';
import { DIVISION_DESCRIPTION, DIVISION_KEYS, DIVISION_NAME } from '@/lib/labels';
import type { DivisionKey, Member } from '@/lib/types';
import FilterResults from './FilterResults';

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
      <Reveal>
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
          <span aria-live="polite" className="tabular-nums">
            {filtered.length} Pengurus Ditampilkan
          </span>
        </div>
      </div>
      </Reveal>

      <Reveal delay={100}>
      <div
        role="group"
        aria-label="Filter divisi pengurus"
        className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto rounded-xl border border-border bg-surface-subtle p-1.5"
      >
        {TABS.map((division) => {
          const active = activeDivision === division;
          return (
            <button
              key={division}
              aria-label={
                division === 'Semua' ? 'Semua' : `${DIVISION_NAME[division]} (${division})`
              }
              aria-pressed={active}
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
      </Reveal>

      <FilterResults resultsKey={activeDivision}>
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface-subtle px-6 py-10 text-center text-sm text-ink-muted">
          Belum ada data pengurus untuk divisi ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((member, index) => (
            <Reveal key={member.id} delay={(index % 3) * 100} className="h-full">
            <article
              className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-colors duration-300 hover:border-maroon/40"
            >
              {/* Foto: slider formal → non-formal (bila ada); tanpa auto-slide */}
              <MemberPhotoSlider member={member} />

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
            </Reveal>
          ))}
        </div>
      )}
      </FilterResults>
    </div>
  );
}
