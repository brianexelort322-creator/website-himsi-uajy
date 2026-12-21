'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

export default function PublicError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center px-5 py-20 text-center lg:px-8 lg:py-28">
        <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-status-critical-soft text-status-critical">
          <AlertTriangle className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1 className="text-ink">Halaman gagal dimuat</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
          Terjadi kesalahan saat mengambil data halaman ini. Coba muat ulang beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className={buttonClasses('maroon', 'lg', 'mt-6')}
        >
          <RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Coba Lagi
        </button>
      </div>
    </section>
  );
}
