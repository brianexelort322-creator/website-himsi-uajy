'use client';

import { useEffect } from 'react';
import { ErrorState } from '@/components/ui/States';

export default function AdminError({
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
    <div className="mx-auto max-w-6xl">
      <ErrorState
        title="Halaman admin gagal dimuat"
        reason="Terjadi kesalahan saat mengambil data. Coba lagi atau muat ulang halaman."
        onRetry={() => retry()}
      />
    </div>
  );
}
