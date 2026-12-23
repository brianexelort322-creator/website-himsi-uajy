'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SelectInput, TextAreaInput, TextInput } from '@/components/ui/Field';
import Modal from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/States';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import ImageUploader from '@/components/admin/ImageUploader';
import NewsBodyEditor from '@/components/admin/NewsBodyEditor';
import SmartImage from '@/components/SmartImage';
import type { ActionResult } from '@/lib/admin/result';
import type { AdminRow, ColumnDef, FieldDef } from '@/components/admin/types';
import { isoToLocalInput, localInputToIso } from '@/lib/utils/datetime';
import {
  formatDateLongID,
  formatDeadlineDateID,
  formatRupiah,
} from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

type FormValue = string | boolean;

interface CrudManagerProps {
  title: string;
  description?: string;
  /** Tampil sebagai bagian dari halaman lain (judul h2). */
  asSection?: boolean;
  addLabel?: string;
  rows: AdminRow[];
  columns: ColumnDef[];
  fields: FieldDef[];
  defaults?: AdminRow;
  searchKeys: string[];
  searchPlaceholder?: string;
  /** Kunci utama baris (default: 'id'). */
  idKey?: string;
  /** Kolom yang dipakai sebagai judul kartu dan teks konfirmasi hapus. */
  labelKey: string;
  saveAction: (formData: FormData) => Promise<ActionResult>;
  deleteAction?: (formData: FormData) => Promise<ActionResult>;
  canCreate?: boolean;
  loadError?: string | null;
  emptyTitle?: string;
  emptyDescription?: string;
}

function toFormValue(field: FieldDef, value: unknown): FormValue {
  if (field.type === 'switch') return Boolean(value);
  if (field.type === 'datetime') return isoToLocalInput(typeof value === 'string' ? value : null);
  if (field.type === 'date') return typeof value === 'string' ? value.slice(0, 10) : '';
  if (field.type === 'time') return typeof value === 'string' ? value.slice(0, 5) : '';
  if (Array.isArray(value)) return value.map((item) => String(item)).join('\n');
  if (value === null || value === undefined) return '';
  return String(value);
}

function buildInitialValues(fields: FieldDef[], source: AdminRow): Record<string, FormValue> {
  const values: Record<string, FormValue> = {};
  for (const field of fields) {
    if (field.name in source && source[field.name] !== undefined) {
      values[field.name] = toFormValue(field, source[field.name]);
    } else if (field.type === 'switch') {
      values[field.name] = false;
    } else if (field.type === 'select') {
      values[field.name] = field.options?.[0]?.value ?? '';
    } else {
      values[field.name] = '';
    }
  }
  return values;
}

export default function CrudManager({
  title,
  description,
  asSection = false,
  addLabel,
  rows,
  columns,
  fields,
  defaults,
  searchKeys,
  searchPlaceholder = 'Cari data…',
  idKey = 'id',
  labelKey,
  saveAction,
  deleteAction,
  canCreate = true,
  loadError = null,
  emptyTitle,
  emptyDescription,
}: CrudManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminRow | null>(null);
  const [values, setValues] = useState<Record<string, FormValue>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminRow | null>(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(q)),
    );
  }, [rows, query, searchKeys]);

  function setValue(name: string, next: FormValue) {
    setValues((prev) => ({ ...prev, [name]: next }));
    setFieldErrors((prev) => {
      if (!(name in prev)) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  function openCreate() {
    setEditing(null);
    setValues(buildInitialValues(fields, defaults ?? {}));
    setFieldErrors({});
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(row: AdminRow) {
    setEditing(row);
    setValues(buildInitialValues(fields, row));
    setFieldErrors({});
    setFormError('');
    setFormOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const formData = new FormData();
    for (const field of fields) {
      const value = values[field.name];
      if (field.type === 'switch') {
        formData.set(field.name, value ? 'true' : 'false');
      } else if (field.type === 'datetime') {
        const text = typeof value === 'string' ? value : '';
        formData.set(field.name, text ? localInputToIso(text) : '');
      } else {
        formData.set(field.name, typeof value === 'string' ? value : '');
      }
    }
    if (editing) {
      const keyValue = editing[idKey];
      if (keyValue !== undefined && keyValue !== null) {
        formData.set(idKey, String(keyValue));
      }
    }

    setSaving(true);
    setFieldErrors({});
    setFormError('');
    try {
      const result = await saveAction(formData);
      if (result.ok) {
        setFormOpen(false);
        showToast(result.message, 'success');
        router.refresh();
      } else {
        const errors = result.fieldErrors ?? {};
        setFieldErrors(errors);
        setFormError(result.error);
        if (Object.keys(errors).length === 0) showToast(result.error, 'error');
      }
    } catch (error) {
      console.error('[admin-save]', error);
      setFormError('Terjadi kesalahan saat menyimpan data. Coba lagi.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteAction || !deleteTarget || deleting) return;
    const formData = new FormData();
    formData.set(idKey, String(deleteTarget[idKey] ?? ''));
    setDeleting(true);
    setDeleteError('');
    try {
      const result = await deleteAction(formData);
      if (result.ok) {
        setDeleteTarget(null);
        showToast(result.message, 'success');
        router.refresh();
      } else {
        setDeleteError(result.error);
      }
    } catch {
      setDeleteError('Terjadi kesalahan saat menghapus data. Coba lagi.');
    } finally {
      setDeleting(false);
    }
  }

  function renderCell(column: ColumnDef, row: AdminRow) {
    const value = row[column.key];
    if (column.type === 'boolean') {
      const active = Boolean(value);
      const labels = column.boolLabels ?? ['Ya', 'Tidak'];
      return (
        <span
          className={cn(
            'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap',
            active ? 'bg-status-open-soft text-status-open-ink' : 'bg-status-archived text-status-archived-ink',
          )}
        >
          {active ? labels[0] : labels[1]}
        </span>
      );
    }
    if (column.type === 'date' || column.type === 'datetime') {
      const text = typeof value === 'string' ? value : '';
      if (!text) return <span className="text-ink-muted">-</span>;
      return (
        <span className="whitespace-nowrap">
          {column.type === 'datetime' ? formatDeadlineDateID(text) : formatDateLongID(text.slice(0, 10))}
        </span>
      );
    }
    if (column.type === 'currency') {
      const amount = Number(value ?? 0);
      return <span className="whitespace-nowrap tabular-nums">{formatRupiah(Number.isFinite(amount) ? amount : 0)}</span>;
    }
    if (column.type === 'image') {
      const src = typeof value === 'string' && value ? value : null;
      if (!src) return <span className="text-ink-muted">-</span>;
      return (
        <SmartImage
          src={src}
          fallback="/images/workshop-uiux.jpg"
          alt={`Gambar ${String(row[labelKey] ?? '')}`}
          wrapperClassName="h-12 w-16 rounded-lg border border-border"
          sizes="64px"
        />
      );
    }
    const text =
      value === null || value === undefined || value === ''
        ? '-'
        : Array.isArray(value)
          ? value.map((item) => String(item)).join(', ')
          : String(value);
    if (column.type === 'badge') {
      const label = column.valueLabels?.[text] ?? text;
      return (
        <span className="inline-flex items-center rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink">
          {label}
        </span>
      );
    }
    return (
      <span className="block max-w-[24rem] truncate" title={text}>
        {text}
      </span>
    );
  }

  function renderField(field: FieldDef) {
    const value = values[field.name];
    const error = fieldErrors[field.name];
    const fullClass = field.full || field.type === 'textarea' ? 'sm:col-span-2' : '';

    if (field.type === 'switch') {
      return (
        <div
          key={field.name}
          className={cn('rounded-xl border border-border bg-surface-subtle px-3.5 py-2', fullClass)}
        >
          <Switch
            checked={Boolean(value)}
            onChange={(next) => setValue(field.name, next)}
            label={field.label}
            description={field.hint ?? (error ? `⚠ ${error}` : undefined)}
          />
          {error && (
            <p role="alert" className="pb-1 text-xs font-medium text-status-critical">
              {error}
            </p>
          )}
        </div>
      );
    }

    if (field.type === 'image') {
      return (
        <div key={field.name} className={cn('space-y-1.5', fullClass)}>
          <ImageUploader
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(url) => setValue(field.name, url)}
            folder={field.folder ?? 'umum'}
            fallbackPreview={field.fallbackPreview ?? '/images/workshop-uiux.jpg'}
            aspectClass={field.aspectClass ?? 'aspect-[4/3]'}
            hint={field.hint}
          />
          {error && (
            <p role="alert" className="text-xs font-medium text-status-critical">
              {error}
            </p>
          )}
        </div>
      );
    }

    if (field.type === 'textarea' && field.toolbar) {
      return (
        <div key={field.name} className={fullClass}>
          <NewsBodyEditor
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(next) => setValue(field.name, next)}
            hint={field.hint}
            error={error}
            placeholder={field.placeholder}
            rows={field.rows ?? 4}
            required={field.required}
          />
        </div>
      );
    }

    if (field.type === 'textarea') {
      return (
        <div key={field.name} className={fullClass}>
          <TextAreaInput
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => setValue(field.name, e.target.value)}
            hint={field.hint}
            error={error}
            placeholder={field.placeholder}
            rows={field.rows ?? 4}
            required={field.required}
          />
        </div>
      );
    }

    if (field.type === 'select') {
      return (
        <div key={field.name} className={fullClass}>
          <SelectInput
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => setValue(field.name, e.target.value)}
            hint={field.hint}
            error={error}
            required={field.required}
          >
            {(field.options ?? []).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </div>
      );
    }

    const inputType =
      field.type === 'number'
        ? 'number'
        : field.type === 'date'
          ? 'date'
          : field.type === 'datetime'
            ? 'datetime-local'
            : field.type === 'time'
              ? 'time'
              : field.type === 'email'
                ? 'email'
                : 'text';

    return (
      <div key={field.name} className={fullClass}>
        <TextInput
          label={field.label}
          type={inputType}
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => setValue(field.name, e.target.value)}
          hint={field.hint}
          error={error}
          placeholder={field.placeholder}
          required={field.required}
          inputMode={field.type === 'number' ? 'numeric' : undefined}
        />
      </div>
    );
  }

  const Heading = asSection ? 'h2' : 'h1';
  const deleteLabel = deleteTarget ? String(deleteTarget[labelKey] ?? 'data ini') : '';

  return (
    <section aria-labelledby={`judul-${title.replace(/\s+/g, '-').toLowerCase()}`} className="min-w-0 space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Heading
            id={`judul-${title.replace(/\s+/g, '-').toLowerCase()}`}
            className={cn(
              'font-extrabold tracking-tight text-ink',
              asSection ? 'text-xl' : 'text-2xl',
            )}
          >
            {title}
          </Heading>
          {description && <p className="mt-1 max-w-2xl text-sm text-ink-muted">{description}</p>}
        </div>
        {canCreate && (
          <Button variant="maroon" onClick={openCreate} className="shrink-0 self-start">
            <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            {addLabel ?? `Tambah ${title}`}
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={`Cari ${title}`}
            className="min-h-11 w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </div>
        <p className="text-xs font-medium text-ink-muted" aria-live="polite">
          Menampilkan {filtered.length} dari {rows.length} data
        </p>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-status-critical bg-status-critical-soft px-4 py-4 text-sm text-status-critical"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <div>
            <p className="font-semibold">Data gagal dimuat</p>
            <p className="mt-0.5">{loadError}</p>
          </div>
        </div>
      ) : rows.length === 0 ? (
        <EmptyState
          title={emptyTitle ?? `Belum ada ${title.toLowerCase()}`}
          description={
            emptyDescription ??
            `Data yang ditambahkan akan langsung tampil di sini. Klik tombol tambah untuk membuat data pertama.`
          }
          action={
            canCreate ? (
              <Button variant="maroon" onClick={openCreate}>
                <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                {addLabel ?? `Tambah ${title}`}
              </Button>
            ) : undefined
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="Data tidak ditemukan"
          description={`Tidak ada data yang cocok dengan pencarian "${query.trim()}". Coba kata kunci lain.`}
        />
      ) : (
        <>
          {/* Tabel desktop */}
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-white md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-maroon text-xs font-semibold text-white">
                    {columns.map((column) => (
                      <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3">
                        {column.label}
                      </th>
                    ))}
                    <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((row, index) => (
                    <tr key={String(row[idKey] ?? index)} className="hover:bg-surface-subtle">
                      {columns.map((column) => (
                        <td key={column.key} className="px-4 py-3 align-middle text-ink">
                          {renderCell(column, row)}
                        </td>
                      ))}
                      <td className="px-4 py-2 align-middle">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            aria-label={`Ubah ${String(row[labelKey] ?? '')}`}
                            title="Ubah"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-maroon transition-colors hover:bg-maroon-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                          >
                            <Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                          </button>
                          {deleteAction && (
                            <button
                              type="button"
                              onClick={() => {
                                setDeleteError('');
                                setDeleteTarget(row);
                              }}
                              aria-label={`Hapus ${String(row[labelKey] ?? '')}`}
                              title="Hapus"
                              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-status-critical transition-colors hover:bg-status-critical-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kartu ponsel */}
          <ul className="space-y-3 md:hidden">
            {filtered.map((row, index) => (
              <li
                key={String(row[idKey] ?? index)}
                className="rounded-2xl border border-border bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-bold text-ink">
                      {String(row[labelKey] ?? '-')}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(row)}
                      aria-label={`Ubah ${String(row[labelKey] ?? '')}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-maroon hover:bg-maroon-tint"
                    >
                      <Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                    {deleteAction && (
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteError('');
                          setDeleteTarget(row);
                        }}
                        aria-label={`Hapus ${String(row[labelKey] ?? '')}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-status-critical hover:bg-status-critical-soft"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
                <dl className="mt-2 grid grid-cols-[auto,minmax(0,1fr)] gap-x-3 gap-y-1.5 text-xs">
                  {columns
                    .filter((column) => column.key !== labelKey)
                    .map((column) => (
                      <div key={column.key} className="contents">
                        <dt className="text-ink-muted">{column.label}</dt>
                        <dd className="min-w-0 break-words text-ink">{renderCell(column, row)}</dd>
                      </div>
                    ))}
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Modal tambah/ubah */}
      <Modal
        open={formOpen}
        onClose={() => {
          if (!saving) setFormOpen(false);
        }}
        title={editing ? `Ubah ${title}` : `Tambah ${title}`}
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-status-critical bg-status-critical-soft px-3.5 py-2.5 text-sm font-medium text-status-critical"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">{fields.map((field) => renderField(field))}</div>
          <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setFormOpen(false)} disabled={saving}>
              Batal
            </Button>
            <Button type="submit" variant="maroon" loading={saving}>
              {editing ? 'Simpan Perubahan' : 'Simpan'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal konfirmasi hapus */}
      <Modal
        open={deleteTarget !== null}
        onClose={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        title={`Hapus ${title}?`}
        maxWidthClass="max-w-md"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-status-critical bg-status-critical-soft p-3.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-status-critical" strokeWidth={2} aria-hidden="true" />
            <p className="text-sm text-ink">
              Data <span className="font-bold">&ldquo;{deleteLabel}&rdquo;</span> akan dihapus permanen.
              Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>
          {deleteError && (
            <p role="alert" className="text-sm font-medium text-status-critical">
              {deleteError}
            </p>
          )}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Batal
            </Button>
            <Button variant="danger" onClick={handleDelete} loading={deleting}>
              {deleting ? 'Menghapus…' : 'Ya, Hapus'}
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
