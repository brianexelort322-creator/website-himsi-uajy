'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

/** Tombol salin kecil (ikon) untuk email/nomor resmi di halaman Kontak. */
export default function CopyButton({
  value,
  label,
  toastLabel,
}: {
  value: string;
  label: string;
  toastLabel?: string;
}) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      showToast(toastLabel ?? 'Berhasil disalin ke papan klip', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Gagal menyalin. Salin teks secara manual.', 'error');
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-maroon hover:bg-maroon-tint motion-reduce:transition-none"
    >
      {copied ? (
        <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
      )}
    </button>
  );
}
