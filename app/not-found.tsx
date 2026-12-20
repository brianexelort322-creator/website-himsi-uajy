import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

export const metadata = { title: 'Halaman Tidak Ditemukan' };

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-5">
      <div className="max-w-md text-center">
        <p className="text-sm font-bold tabular-nums text-maroon">404</p>
        <h1 className="mt-2 text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm text-ink-muted">
          Alamat yang Anda buka tidak tersedia atau konten sudah dihapus. Kembali ke beranda untuk
          melanjutkan.
        </p>
        <Link href="/" className={buttonClasses('gold', 'lg', 'mt-6')}>
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
