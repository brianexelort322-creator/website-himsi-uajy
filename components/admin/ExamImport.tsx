'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, CheckCircle2, FileSpreadsheet, Upload, XCircle } from 'lucide-react';
import { Button, buttonClasses } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import {
  EXAM_CSV_TEMPLATE,
  validateExamCsv,
  type ExamCsvResult,
} from '@/lib/admin/exam-csv';
import type { ActionResult } from '@/lib/admin/result';
import { formatDateID, formatTimeID } from '@/lib/utils/format';

interface ExamImportProps {
  importAction: (formData: FormData) => Promise<ActionResult>;
}

const EMPTY_RESULT: ExamCsvResult = { rows: [], fileErrors: [] };
const MAX_PREVIEW = 100;

export default function ExamImport({ importAction }: ExamImportProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [result, setResult] = useState<ExamCsvResult>(EMPTY_RESULT);
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState('');

  const validRows = useMemo(() => result.rows.filter((row) => row.errors.length === 0), [result]);
  const invalidRows = useMemo(() => result.rows.filter((row) => row.errors.length > 0), [result]);
  const hasInput = text.trim().length > 0;

  function analyze(csvText: string) {
    setImportError('');
    setResult(csvText.trim() ? validateExamCsv(csvText) : EMPTY_RESULT);
  }

  async function handleFile(file?: File) {
    if (!file) return;
    setFileName(file.name);
    try {
      const content = await file.text();
      setText(content);
      analyze(content);
    } catch {
      setImportError('Gagal membaca berkas. Pastikan berkas berupa teks CSV.');
    }
  }

  function downloadTemplate() {
    const blob = new Blob([`${EXAM_CSV_TEMPLATE}\n`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'template-jadwal-ujian.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleImport() {
    if (importing || validRows.length === 0) return;
    const formData = new FormData();
    formData.set('rows', JSON.stringify(validRows.map((row) => row.data)));
    setImporting(true);
    setImportError('');
    try {
      const response = await importAction(formData);
      if (response.ok) {
        showToast(response.message, 'success');
        setText('');
        setFileName('');
        setResult(EMPTY_RESULT);
        router.refresh();
      } else {
        setImportError(response.error);
        showToast(response.error, 'error');
      }
    } catch {
      setImportError('Terjadi kesalahan saat mengimpor jadwal. Coba lagi.');
    } finally {
      setImporting(false);
    }
  }

  return (
    <section aria-labelledby="judul-impor-csv" className="space-y-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="judul-impor-csv" className="text-xl font-extrabold tracking-tight text-ink">
            Impor CSV Jadwal Ujian
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-muted">
            Unggah berkas CSV atau tempel data dari spreadsheet. Pratinjau dan validasi tampil
            sebelum data disimpan. Baris dengan kunci yang sama (jenis ujian, kode mata kuliah,
            kelas, tanggal, jam mulai) akan diperbarui.
          </p>
        </div>
        <button type="button" onClick={downloadTemplate} className={buttonClasses('outline', 'md', 'shrink-0 self-start')}>
          <FileSpreadsheet className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Unduh Template
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <span className="block text-sm font-semibold text-ink">Berkas CSV</span>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv,text/plain"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              void handleFile(file);
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-subtle px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-maroon hover:bg-maroon-tint"
          >
            <Upload className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            {fileName ? `Berkas terpilih: ${fileName}` : 'Pilih berkas CSV'}
          </button>
        </div>
        <div className="space-y-2">
          <label htmlFor="csv-teks" className="block text-sm font-semibold text-ink">
            Atau tempel teks CSV
          </label>
          <textarea
            id="csv-teks"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setFileName('');
              analyze(e.target.value);
            }}
            rows={4}
            spellCheck={false}
            placeholder="exam_type,course_name,exam_date,start_time,end_time,npm_start,npm_end,…"
            className="min-h-24 w-full rounded-lg border border-border bg-white px-3.5 py-2 font-mono text-xs text-ink placeholder:text-ink-muted focus:border-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </div>
      </div>

      {result.fileErrors.length > 0 && (
        <div role="alert" className="space-y-1 rounded-xl border border-status-critical bg-status-critical-soft px-3.5 py-3 text-sm font-medium text-status-critical">
          {result.fileErrors.map((message) => (
            <p key={message} className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{message}</span>
            </p>
          ))}
        </div>
      )}

      {result.rows.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-status-open-soft px-3 py-1.5 text-status-open-ink">
              <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              {validRows.length} baris siap diimpor
            </span>
            <span
              className={
                invalidRows.length > 0
                  ? 'inline-flex items-center gap-1.5 rounded-full bg-status-critical-soft px-3 py-1.5 text-status-critical'
                  : 'inline-flex items-center gap-1.5 rounded-full bg-status-archived px-3 py-1.5 text-status-archived-ink'
              }
            >
              {invalidRows.length > 0 ? (
                <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              )}
              {invalidRows.length} baris bermasalah
            </span>
            <span className="font-normal text-ink-muted">Total {result.rows.length} baris data</span>
          </div>

          <div className="max-h-96 overflow-auto rounded-xl border border-border">
            <table className="w-full min-w-[56rem] text-left text-xs">
              <thead className="sticky top-0 bg-maroon text-white">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Baris</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Jenis</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Kode</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Mata Kuliah</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Kelas</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Hari</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Tanggal</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Jam</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Ruang</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {result.rows.slice(0, MAX_PREVIEW).map((row) => {
                  const d = row.data;
                  const ok = row.errors.length === 0;
                  return (
                    <tr key={row.line} className={ok ? 'bg-white' : 'bg-status-critical-tint'}>
                      <td className="px-3 py-2 tabular-nums text-ink-muted">{row.line}</td>
                      <td className="px-3 py-2">{String(d.exam_type ?? '-')}</td>
                      <td className="px-3 py-2">{String(d.course_code ?? '-') || '-'}</td>
                      <td className="px-3 py-2 font-medium text-ink">{String(d.course_name ?? '-')}</td>
                      <td className="px-3 py-2">{String(d.class_name ?? '-') || '-'}</td>
                      <td className="px-3 py-2">{String(d.day ?? '-') || '-'}</td>
                      <td className="whitespace-nowrap px-3 py-2">
                        {typeof d.exam_date === 'string' && d.exam_date
                          ? formatDateID(d.exam_date)
                          : '-'}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2">
                        {typeof d.start_time === 'string' && d.start_time
                          ? `${formatTimeID(d.start_time)}–${formatTimeID(String(d.end_time ?? ''))}`
                          : '-'}
                      </td>
                      <td className="px-3 py-2">{String(d.room ?? '-') || '-'}</td>
                      <td className="px-3 py-2">
                        {ok ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-status-open-soft px-2 py-0.5 font-semibold text-status-open-ink">
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            Siap
                          </span>
                        ) : (
                          <div className="min-w-[16rem] space-y-1">
                            {row.errors.map((message) => (
                              <p key={message} className="flex items-start gap-1 font-medium text-status-critical">
                                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                                <span>{message}</span>
                              </p>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {result.rows.length > MAX_PREVIEW && (
            <p className="text-xs text-ink-muted">
              Menampilkan {MAX_PREVIEW} baris pertama dari {result.rows.length}. Semua baris valid tetap diimpor.
            </p>
          )}
        </div>
      )}

      {importError && (
        <p role="alert" className="rounded-lg border border-status-critical bg-status-critical-soft px-3.5 py-2.5 text-sm font-medium text-status-critical">
          {importError}
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Hanya baris valid yang diimpor. Baris bermasalah dilewati dan dapat diperbaiki di berkas.
        </p>
        <Button
          variant="maroon"
          onClick={handleImport}
          loading={importing}
          disabled={!hasInput || validRows.length === 0}
          className="shrink-0 self-start sm:self-auto"
        >
          Impor {validRows.length > 0 ? `${validRows.length} Baris Valid` : 'Jadwal'}
        </Button>
      </div>
    </section>
  );
}
