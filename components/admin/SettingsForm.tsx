'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TextAreaInput, TextInput } from '@/components/ui/Field';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import ImageUploader from '@/components/admin/ImageUploader';
import type { ActionResult } from '@/lib/admin/result';
import type { AdminRow } from '@/components/admin/types';
import { isoToLocalInput, localInputToIso } from '@/lib/utils/datetime';
import { cn } from '@/lib/utils/cn';

type SField =
  | { kind: 'text' | 'url' | 'email' | 'datetime'; name: string; label: string; hint?: string; placeholder?: string; required?: boolean; full?: boolean }
  | { kind: 'textarea' | 'lines'; name: string; label: string; hint?: string; rows?: number; placeholder?: string }
  | { kind: 'image'; name: string; label: string; folder: string; aspectClass?: string; hint?: string }
  | { kind: 'switch'; name: string; label: string; description?: string };

interface SSection {
  title: string;
  description?: string;
  fields: SField[];
}

const SECTIONS: SSection[] = [
  {
    title: 'Identitas & Hero',
    description: 'Teks utama yang tampil di beranda dan navbar.',
    fields: [
      { kind: 'text', name: 'period_label', label: 'Label periode', required: true, hint: 'Contoh: 2026/2027.' },
      { kind: 'text', name: 'cabinet_name', label: 'Nama kabinet' },
      { kind: 'text', name: 'hero_title', label: 'Judul hero', required: true, full: true },
      { kind: 'textarea', name: 'hero_subtitle', label: 'Subjudul hero', rows: 3 },
    ],
  },
  {
    title: 'Gambar Situs',
    description: 'Kompresi WebP otomatis (±300 KB). Gambar disimpan di Supabase Storage.',
    fields: [
      { kind: 'image', name: 'hero_image_url', label: 'Gambar hero', folder: 'hero', aspectClass: 'aspect-[16/9]' },
      { kind: 'image', name: 'banner_url', label: 'Banner OPREC', folder: 'banner', aspectClass: 'aspect-[16/9]' },
      { kind: 'image', name: 'logo_url', label: 'Logo situs', folder: 'logo', aspectClass: 'aspect-square' },
      { kind: 'image', name: 'favicon_url', label: 'Favicon', folder: 'logo', aspectClass: 'aspect-square', hint: 'Gunakan PNG persegi (disarankan 512×512 px).' },
    ],
  },
  {
    title: 'Konten Halaman Tentang',
    description: 'Teks visi, misi, dan filosofi yang tampil di halaman Tentang dan Kepengurusan.',
    fields: [
      { kind: 'textarea', name: 'about_description', label: 'Pengantar Tentang HIMSI UAJY', rows: 3 },
      { kind: 'textarea', name: 'vision_text', label: 'Visi kepengurusan', rows: 3 },
      { kind: 'lines', name: 'mission_items', label: 'Misi strategis', rows: 4, hint: 'Tulis satu misi per baris.' },
      { kind: 'textarea', name: 'philosophy_text', label: 'Filosofi kabinet', rows: 3 },
    ],
  },
  {
    title: 'Kontak Resmi & Media Sosial',
    description:
      'Satu set kontak resmi organisasi dan 4 tautan media sosial (Instagram, Facebook, WhatsApp, YouTube) yang tampil di halaman Kontak dan Footer.',
    fields: [
      { kind: 'email', name: 'official_email', label: 'Email resmi organisasi', placeholder: 'official.himsiuajy@gmail.com' },
      { kind: 'text', name: 'whatsapp_number', label: 'Nomor WhatsApp resmi', placeholder: '+62 812-2700-4101' },
      { kind: 'url', name: 'whatsapp_url', label: 'Tautan chat WhatsApp', placeholder: 'https://wa.me/6281227004101' },
      { kind: 'text', name: 'service_hours', label: 'Jam layanan sekretariat', placeholder: 'Senin–Jumat, 09.00–16.30 WIB' },
      { kind: 'textarea', name: 'address', label: 'Alamat sekretariat', rows: 2 },
      { kind: 'url', name: 'maps_url', label: 'Tautan Google Maps', hint: 'Dipakai untuk tombol buka peta.' },
      { kind: 'url', name: 'maps_embed_url', label: 'URL sematan peta (iframe)', full: true, hint: 'Kosongkan bila peta tidak ditampilkan.' },
      { kind: 'text', name: 'instagram_handle', label: 'Nama akun Instagram', placeholder: '@himsi.uajy' },
      { kind: 'url', name: 'instagram_url', label: 'Tautan Instagram', placeholder: 'https://instagram.com/...' },
      { kind: 'text', name: 'facebook_handle', label: 'Nama halaman Facebook', placeholder: 'HIMSI UAJY' },
      { kind: 'url', name: 'facebook_url', label: 'Tautan Facebook', placeholder: 'https://facebook.com/...' },
      { kind: 'text', name: 'youtube_channel', label: 'Nama kanal YouTube', placeholder: 'HIMSI UAJY Official' },
      { kind: 'url', name: 'youtube_url', label: 'Tautan YouTube', placeholder: 'https://youtube.com/@himsiuajy7005' },
    ],
  },
  {
    title: 'Formulir & Kemitraan',
    description: 'Situs tidak menyimpan data pendaftaran. Semua formulir diarahkan ke Google Form/WhatsApp.',
    fields: [
      { kind: 'url', name: 'aspirasi_form_url', label: 'Tautan Google Form aspirasi' },
      { kind: 'url', name: 'submit_opportunity_form_url', label: 'Tautan Google Form kirim peluang' },
      { kind: 'email', name: 'partnership_email', label: 'Email kemitraan', placeholder: 'nama@uajy.ac.id' },
      { kind: 'textarea', name: 'partnership_text', label: 'Teks kemitraan', rows: 3 },
    ],
  },
  {
    title: 'Banner OPREC',
    description: 'Tampilkan pengumuman open recruitment di beranda.',
    fields: [
      { kind: 'switch', name: 'show_oprec_banner', label: 'Tampilkan banner OPREC', description: 'Matikan untuk menyembunyikan banner dari beranda.' },
      { kind: 'text', name: 'oprec_title', label: 'Judul OPREC', full: true },
      { kind: 'textarea', name: 'oprec_description', label: 'Deskripsi OPREC', rows: 3 },
      { kind: 'datetime', name: 'oprec_deadline', label: 'Tenggat OPREC', hint: 'Waktu setempat (WIB). Kosongkan bila tanpa tenggat.' },
      { kind: 'text', name: 'oprec_cta_label', label: 'Teks tombol OPREC', placeholder: 'Daftar Sekarang' },
      { kind: 'url', name: 'oprec_cta_url', label: 'Tautan tombol OPREC', placeholder: 'https://forms.gle/...' },
    ],
  },
];

const ALL_FIELDS: SField[] = SECTIONS.flatMap((section) => section.fields);

function initialValue(field: SField, source: AdminRow | null): string | boolean {
  const raw = source ? source[field.name] : undefined;
  if (field.kind === 'switch') return Boolean(raw);
  if (field.kind === 'datetime') return isoToLocalInput(typeof raw === 'string' ? raw : null);
  if (field.kind === 'lines') {
    return Array.isArray(raw) ? raw.map((item) => String(item)).join('\n') : '';
  }
  if (raw === null || raw === undefined) return '';
  return String(raw);
}

export default function SettingsForm({
  initial,
  saveAction,
  loadError,
}: {
  initial: AdminRow | null;
  saveAction: (formData: FormData) => Promise<ActionResult>;
  loadError?: string | null;
}) {
  const router = useRouter();
  const { showToast } = useToast();
  const [values, setValues] = useState<Record<string, string | boolean>>(() => {
    const next: Record<string, string | boolean> = {};
    for (const field of ALL_FIELDS) next[field.name] = initialValue(field, initial);
    return next;
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  function setValue(name: string, next: string | boolean) {
    setValues((prev) => ({ ...prev, [name]: next }));
    setFieldErrors((prev) => {
      if (!(name in prev)) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const formData = new FormData();
    for (const field of ALL_FIELDS) {
      const value = values[field.name];
      if (field.kind === 'switch') {
        formData.set(field.name, value ? 'true' : 'false');
      } else if (field.kind === 'datetime') {
        const text = typeof value === 'string' ? value : '';
        formData.set(field.name, text ? localInputToIso(text) : '');
      } else {
        formData.set(field.name, typeof value === 'string' ? value : '');
      }
    }
    setSaving(true);
    setFormError('');
    setFieldErrors({});
    try {
      const result = await saveAction(formData);
      if (result.ok) {
        showToast(result.message, 'success');
        router.refresh();
      } else {
        setFieldErrors(result.fieldErrors ?? {});
        setFormError(result.error);
        if (Object.keys(result.fieldErrors ?? {}).length === 0) showToast(result.error, 'error');
      }
    } catch {
      setFormError('Terjadi kesalahan saat menyimpan pengaturan. Coba lagi.');
    } finally {
      setSaving(false);
    }
  }

  function renderField(field: SField) {
    const value = values[field.name];
    const error = fieldErrors[field.name];
    const full = field.kind === 'switch' || field.kind === 'textarea' || field.kind === 'lines' || ('full' in field && field.full);

    if (field.kind === 'switch') {
      return (
        <div key={field.name} className="rounded-xl border border-border bg-surface-subtle px-3.5 py-2 sm:col-span-2">
          <Switch
            checked={Boolean(value)}
            onChange={(next) => setValue(field.name, next)}
            label={field.label}
            description={field.description}
          />
        </div>
      );
    }

    if (field.kind === 'image') {
      return (
        <div key={field.name} className="space-y-1.5">
          <ImageUploader
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(url) => setValue(field.name, url)}
            folder={field.folder}
            fallbackPreview="/images/workshop-uiux.jpg"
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

    if (field.kind === 'textarea' || field.kind === 'lines') {
      return (
        <div key={field.name} className="sm:col-span-2">
          <TextAreaInput
            label={field.label}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => setValue(field.name, e.target.value)}
            hint={field.hint}
            error={error}
            rows={field.rows ?? 3}
            placeholder={field.placeholder}
          />
        </div>
      );
    }

    return (
      <div key={field.name} className={cn(full && 'sm:col-span-2')}>
        <TextInput
          label={field.label}
          type={field.kind === 'datetime' ? 'datetime-local' : field.kind === 'email' ? 'email' : 'text'}
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => setValue(field.name, e.target.value)}
          hint={field.hint}
          error={error}
          placeholder={field.placeholder}
          required={'required' in field ? field.required : undefined}
          inputMode={field.kind === 'url' ? 'url' : undefined}
        />
      </div>
    );
  }

  return (
    <section aria-labelledby="judul-pengaturan" className="space-y-5">
      <div>
        <h1 id="judul-pengaturan" className="text-2xl font-extrabold tracking-tight text-ink">
          Pengaturan Situs
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-muted">
          Atur identitas situs, gambar, media sosial, tautan formulir, dan banner OPREC. Perubahan
          langsung ditampilkan ke halaman publik setelah disimpan.
        </p>
      </div>

      {loadError && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-status-critical bg-status-critical-soft px-4 py-4 text-sm text-status-critical">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <div>
            <p className="font-semibold">Pengaturan gagal dimuat</p>
            <p className="mt-0.5">{loadError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {formError && (
          <div role="alert" className="flex items-start gap-2 rounded-xl border border-status-critical bg-status-critical-soft px-3.5 py-2.5 text-sm font-medium text-status-critical">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        {SECTIONS.map((section, idx) => {
          const headingId = `pengaturan-seksi-${idx}`;
          return (
            <fieldset
              key={section.title}
              aria-labelledby={headingId}
              className="rounded-2xl border border-border bg-white p-5 sm:p-6"
            >
              <div className="mb-5 border-b border-border/70 pb-4">
                <h2 id={headingId} className="text-base font-bold text-ink">
                  {section.title}
                </h2>
                {section.description && (
                  <p className="mt-1 text-sm text-ink-muted">{section.description}</p>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {section.fields.map((field) => renderField(field))}
              </div>
            </fieldset>
          );
        })}

        <div className="flex justify-end rounded-2xl border border-border bg-white p-5 sm:p-6">
          <Button type="submit" variant="maroon" loading={saving} size="lg">
            {!saving && <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            Simpan Pengaturan
          </Button>
        </div>
      </form>
    </section>
  );
}
