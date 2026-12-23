'use client';

import { useMemo, useState } from 'react';
import { Calendar, CalendarOff, Clock, MapPin, RotateCcw, Search } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { EXAM_DAYS, EXAM_TYPES } from '@/lib/labels';
import type { ExamDay, ExamSchedule, ExamType } from '@/lib/types';
import { formatDateID, formatTimeID } from '@/lib/utils/format';
import Reveal from '@/components/public/Reveal';
import FilterResults from './FilterResults';

type DayFilter = 'Semua' | ExamDay;

export default function AcademicExplorer({ exams }: { exams: ExamSchedule[] }) {
  const [examType, setExamType] = useState<ExamType>('UTS');
  const [dayFilter, setDayFilter] = useState<DayFilter>('Semua');
  const [classFilter, setClassFilter] = useState('Semua');
  const [query, setQuery] = useState('');
  const [npmQuery, setNpmQuery] = useState('');

  const classOptions = useMemo(() => {
    const names = new Set<string>();
    for (const exam of exams) {
      if (exam.class_name) names.add(exam.class_name);
    }
    return ['Semua', ...Array.from(names).sort()];
  }, [exams]);

  const baseSchedulesForType = useMemo(
    () => exams.filter((exam) => exam.exam_type === examType),
    [exams, examType],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const npmDigits = npmQuery.replace(/\D/g, '');
    const npmNumber = npmDigits ? Number(npmDigits) : null;
    return exams.filter((exam) => {
      const matchType = exam.exam_type === examType;
      const matchDay = dayFilter === 'Semua' || exam.day === dayFilter;
      const matchClass = classFilter === 'Semua' || exam.class_name === classFilter;
      const matchNpm =
        npmNumber === null || (npmNumber >= exam.npm_start && npmNumber <= exam.npm_end);
      const matchQuery =
        !q ||
        exam.course_name.toLowerCase().includes(q) ||
        exam.course_code.toLowerCase().includes(q) ||
        exam.class_name.toLowerCase().includes(q) ||
        exam.room.toLowerCase().includes(q) ||
        exam.lecturer.toLowerCase().includes(q) ||
        `${exam.npm_start}-${exam.npm_end}`.includes(q);
      return matchType && matchDay && matchClass && matchNpm && matchQuery;
    });
  }, [exams, examType, dayFilter, classFilter, query, npmQuery]);

  const hasFilter =
    dayFilter !== 'Semua' ||
    classFilter !== 'Semua' ||
    query.trim() !== '' ||
    npmQuery.trim() !== '';

  const isTypeEmpty = baseSchedulesForType.length === 0;

  const resetFilters = () => {
    setDayFilter('Semua');
    setClassFilter('Semua');
    setQuery('');
    setNpmQuery('');
  };

  return (
    <div className="space-y-8">
      <Reveal>
      <div className="space-y-4 rounded-2xl border border-border bg-surface-subtle p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-xl flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari mata kuliah, kelas, ruang, atau dosen..."
              aria-label="Cari jadwal ujian"
              className="min-h-11 w-full rounded-lg border border-border bg-white pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Pilih jenis ujian"
              className="inline-flex rounded-xl border border-border bg-white p-1"
            >
              {EXAM_TYPES.map((type) => {
                const active = examType === type;
                return (
                  <button
                    key={type}
                    aria-pressed={active}
                    type="button"
                    onClick={() => setExamType(type)}
                    className={`min-h-11 rounded-lg px-4 py-1.5 text-sm font-bold transition-colors ${
                      active ? 'bg-maroon text-white' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              aria-label="Filter kelas"
              className="min-h-11 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-semibold text-ink"
            >
              {classOptions.map((name) => (
                <option key={name} value={name}>
                  {name === 'Semua' ? 'Kelas: Semua' : `Kelas ${name}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pt-1">
            {(['Semua', ...EXAM_DAYS] as DayFilter[]).map((day) => {
              const active = dayFilter === day;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDayFilter(day)}
                  className={`min-h-11 shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-gold font-bold text-maroon'
                      : 'border border-border bg-white text-ink-muted hover:text-ink'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <input
              type="search"
              inputMode="numeric"
              value={npmQuery}
              onChange={(e) => setNpmQuery(e.target.value)}
              placeholder="Cek NPM Anda (mis. 241712010)"
              aria-label="Filter rentang NPM"
              className="min-h-11 w-full rounded-lg border border-border bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>
        </div>
      </div>
      </Reveal>

      <FilterResults resultsKey={`${examType}-${dayFilter}-${classFilter}`} className="space-y-8">
      {filtered.length === 0 ? (
        isTypeEmpty ? (
          <EmptyState
            icon={<CalendarOff className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />}
            title={`Belum ada jadwal ${examType}`}
            description="Jadwal ujian belum dipublikasikan. Silakan cek kembali secara berkala."
          />
        ) : (
          <EmptyState
            title="Jadwal ujian tidak ditemukan"
            description="Pastikan kata kunci mata kuliah, kelas, hari, atau NPM sudah sesuai."
            action={
              hasFilter ? (
                <button type="button" onClick={resetFilters} className={buttonClasses('maroon')}>
                  <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Reset Filter
                </button>
              ) : undefined
            }
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="text-xs font-semibold tabular-nums text-ink-muted">
            {filtered.length} jadwal {examType} ditampilkan
          </p>

          {/* Tabel desktop */}
          <Reveal>
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-white md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-maroon text-xs font-semibold text-white">
                    <th scope="col" className="px-5 py-3.5">Hari &amp; Tanggal</th>
                    <th scope="col" className="px-5 py-3.5">Jam</th>
                    <th scope="col" className="px-5 py-3.5">Mata Kuliah</th>
                    <th scope="col" className="px-5 py-3.5">Kelas</th>
                    <th scope="col" className="px-5 py-3.5">Ruang</th>
                    <th scope="col" className="px-5 py-3.5">Rentang NPM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {filtered.map((exam, idx) => (
                    <tr key={exam.id} className={idx % 2 === 1 ? 'bg-surface-subtle' : 'bg-white'}>
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="font-semibold text-ink">{exam.day}</div>
                        <div className="text-xs tabular-nums text-ink-muted">
                          {formatDateID(exam.exam_date)}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-medium tabular-nums text-ink">
                        {formatTimeID(exam.start_time)}–{formatTimeID(exam.end_time)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-ink">{exam.course_name}</div>
                        <div className="text-xs text-ink-muted">
                          {exam.course_code}, {exam.lecturer}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-bold text-maroon">
                          Kelas {exam.class_name}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-semibold text-ink">{exam.room}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs tabular-nums text-ink-muted">
                        {exam.npm_start}–{exam.npm_end}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </Reveal>

          {/* Kartu ponsel */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filtered.map((exam, index) => (
              <Reveal key={exam.id} delay={(index % 3) * 100}>
              <article
                className="space-y-3 rounded-2xl border border-border bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-maroon">{exam.course_code}</div>
                    <h3 className="text-base font-bold text-ink">{exam.course_name}</h3>
                  </div>
                  <span className="shrink-0 rounded-md bg-maroon-tint px-2.5 py-1 text-xs font-bold text-maroon">
                    Kelas {exam.class_name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs text-ink-muted">
                  <div className="flex items-center gap-1.5 tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-maroon" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {exam.day}, {formatDateID(exam.exam_date)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-maroon" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {formatTimeID(exam.start_time)}–{formatTimeID(exam.end_time)}
                    </span>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5 font-semibold text-ink">
                    <MapPin className="h-3.5 w-3.5 text-maroon" strokeWidth={2} aria-hidden="true" />
                    <span>{exam.room}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-surface-subtle px-3 py-2 text-xs tabular-nums text-ink-muted">
                  Rentang NPM:{' '}
                  <span className="font-semibold text-ink">
                    {exam.npm_start}–{exam.npm_end}
                  </span>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </>
      )}
      </FilterResults>
    </div>
  );
}
