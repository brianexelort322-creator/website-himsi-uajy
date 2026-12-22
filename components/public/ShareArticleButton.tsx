'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

const BUTTON_CLASS =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-maroon/40 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

export default function ShareArticleButton() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      showToast('Tautan artikel disalin ke papan klip', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Gagal menyalin tautan. Salin tautan secara manual.', 'error');
    }
  }

  return (
    <button type="button" onClick={copyLink} className={BUTTON_CLASS}>
      {copied ? (
        <Check className="h-4 w-4 text-status-open" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      )}
      {copied ? 'Tersalin!' : 'Salin Link'}
    </button>
  );
}
