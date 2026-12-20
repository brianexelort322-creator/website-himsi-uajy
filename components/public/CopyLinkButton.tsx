'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export default function CopyLinkButton({ url }: { url: string }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast('Tautan pendaftaran disalin ke papan klip', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Gagal menyalin tautan. Salin tautan secara manual.', 'error');
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={buttonClasses('outline', 'lg', 'px-5')}>
      {copied ? (
        <Check className="h-4 w-4 text-status-open" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      )}
      {copied ? 'Tautan Disalin' : 'Salin Tautan'}
    </button>
  );
}
