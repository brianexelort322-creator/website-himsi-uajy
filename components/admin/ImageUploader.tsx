'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { buttonClasses } from '@/components/ui/Button';
import { compressToWebp } from '@/lib/image/compress';
import { formatKb, slugify } from '@/lib/utils/format';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createClient } from '@/lib/supabase/client';

interface ImageUploaderProps {
  label: string;
  /** URL gambar tersimpan (Supabase Storage atau path lokal /public). */
  value: string;
  onChange: (url: string) => void;
  /** Subfolder di bucket `media`, mis. "berita" atau "pengurus". */
  folder?: string;
  /** Path gambar lokal di /public sebagai cadangan pratinjau. */
  fallbackPreview?: string;
  aspectClass?: string;
  hint?: string;
}

type Phase = 'idle' | 'compressing' | 'uploading' | 'error';

interface UploadStats {
  beforeBytes: number;
  afterBytes: number;
  width: number;
  height: number;
}

export default function ImageUploader({
  label,
  value,
  onChange,
  folder = 'umum',
  fallbackPreview = '/images/workshop-uiux.jpg',
  aspectClass = 'aspect-[4/3]',
  hint = 'Format JPG, PNG, atau WebP (maks. 15 MB). Gambar dikompres otomatis ke WebP target ±300 KB.',
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [error, setError] = useState('');
  const [stats, setStats] = useState<UploadStats | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [pendingBlob, setPendingBlob] = useState<Blob | null>(null);
  const [pendingName, setPendingName] = useState('gambar');

  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview);
    };
  }, [localPreview]);

  const busy = phase === 'compressing' || phase === 'uploading';
  const previewSrc = localPreview ?? (value || fallbackPreview);

  async function upload(blob: Blob, baseName: string) {
    if (!isSupabaseConfigured()) {
      setPhase('error');
      setError('Supabase belum dikonfigurasi. Isi variabel lingkungan di .env.local lalu muat ulang.');
      return;
    }
    setPhase('uploading');
    setError('');
    try {
      const supabase = createClient();
      const safeName = slugify(baseName) || 'gambar';
      const path = `${folder}/${Date.now()}-${safeName}.webp`;
      const { error: uploadError } = await supabase.storage.from('media').upload(path, blob, {
        contentType: 'image/webp',
        cacheControl: '31536000',
        upsert: false,
      });
      if (uploadError) {
        console.error('[upload-media]', uploadError);
        throw new Error('Gagal mengunggah gambar ke penyimpanan. Coba lagi.');
      }
      const { data } = supabase.storage.from('media').getPublicUrl(path);
      onChange(data.publicUrl);
      setPendingBlob(null);
      setPhase('idle');
    } catch (err) {
      setPhase('error');
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengunggah gambar.');
    }
  }

  async function handleFile(file?: File) {
    if (!file) return;
    setError('');
    setStats(null);
    setPendingBlob(null);
    setPhase('compressing');
    try {
      const result = await compressToWebp(file);
      const previewUrl = URL.createObjectURL(result.blob);
      setLocalPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return previewUrl;
      });
      setStats({
        beforeBytes: result.beforeBytes,
        afterBytes: result.afterBytes,
        width: result.width,
        height: result.height,
      });
      setPendingBlob(result.blob);
      setPendingName(file.name.replace(/\.[^.]+$/, ''));
      await upload(result.blob, file.name.replace(/\.[^.]+$/, ''));
    } catch (err) {
      setPhase('error');
      setError(err instanceof Error ? err.message : 'Gagal memproses gambar.');
    }
  }

  function reset() {
    onChange('');
    setStats(null);
    setError('');
    setPendingBlob(null);
    setLocalPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setPhase('idle');
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-semibold text-ink">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          void handleFile(file);
        }}
      />

      {value || localPreview ? (
        <div className="space-y-3 rounded-xl border border-border bg-surface-subtle p-3">
          {localPreview ? (
            <div className={`relative w-full max-w-xs overflow-hidden rounded-[10px] border border-border ${aspectClass}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={localPreview} alt={`Pratinjau ${label}`} className="h-full w-full object-cover" />
            </div>
          ) : (
            <SmartImage
              src={value}
              fallback={fallbackPreview}
              alt={`Pratinjau ${label}`}
              wrapperClassName={`w-full max-w-xs rounded-[10px] border border-border ${aspectClass}`}
              sizes="320px"
            />
          )}

          {stats && (
            <div
              aria-live="polite"
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-status-open-soft px-3 py-1.5 text-xs font-semibold text-status-open-ink"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="tabular-nums">
                WebP: {formatKb(stats.beforeBytes)} menjadi {formatKb(stats.afterBytes)}
              </span>
              <span className="font-normal opacity-80">
                ({stats.width}×{stats.height} px)
              </span>
            </div>
          )}

          {phase === 'compressing' && (
            <p className="flex items-center gap-2 text-xs font-medium text-ink-muted" aria-live="polite">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Mengompres gambar ke WebP…
            </p>
          )}
          {phase === 'uploading' && (
            <p className="flex items-center gap-2 text-xs font-medium text-ink-muted" aria-live="polite">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Mengunggah ke penyimpanan…
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
              className={buttonClasses('outline', 'md', 'px-3.5')}
            >
              <RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Ganti Gambar
            </button>
            {phase === 'error' && pendingBlob && (
              <button
                type="button"
                onClick={() => void upload(pendingBlob, pendingName)}
                className={buttonClasses('maroon', 'md', 'px-3.5')}
              >
                Coba Unggah Lagi
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={reset}
              className={buttonClasses('danger', 'md', 'px-3.5')}
            >
              <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Hapus
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void handleFile(e.dataTransfer.files?.[0]);
          }}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-surface-subtle px-5 py-7 text-center transition-colors hover:border-maroon hover:bg-maroon-tint disabled:opacity-60"
        >
          <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
            {busy ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : (
              <ImagePlus className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            )}
          </span>
          <span className="text-sm font-semibold text-ink">
            {phase === 'compressing'
              ? 'Mengompres gambar ke WebP…'
              : phase === 'uploading'
                ? 'Mengunggah ke penyimpanan…'
                : 'Seret gambar ke sini atau klik untuk memilih berkas'}
          </span>
          <span className="mt-1 text-xs text-ink-muted">{hint}</span>
        </button>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-status-critical bg-status-critical-soft px-3 py-2 text-xs font-medium text-status-critical"
        >
          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
