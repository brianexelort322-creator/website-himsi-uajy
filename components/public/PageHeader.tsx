import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/**
 * Kepala halaman publik.
 * Latar maroon pekat memisahkan judul halaman dari isi (hierarki), dengan satu
 * garis emas tipis di tepi bawah sebagai aksen identitas HIMSI.
 * Tanpa pola titik, glow radial, watermark, atau gradasi dekoratif (R-01, R-07, R-13).
 */
export default function PageHeader({
  title,
  description,
  section,
  children,
}: {
  title: string;
  description?: string;
  /** Nama halaman singkat untuk breadcrumb, mis. "Tentang". */
  section?: string;
  children?: ReactNode;
}) {
  const crumbLabel = section ?? title;

  return (
    <header className="relative isolate overflow-hidden bg-maroon-dark pb-14 text-white lg:pb-16">
      <div className="relative mx-auto max-w-[1280px] px-5 pt-8 lg:px-8 lg:pt-10">
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link
                href="/"
                className="transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-gold motion-reduce:transition-none"
              >
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-white/50" strokeWidth={2} />
            </li>
            <li aria-current="page" className="font-medium text-white">
              {crumbLabel}
            </li>
          </ol>
        </nav>

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h1 className="animate-fade-up animate-delay-1 text-white">{title}</h1>
            {description && (
              <p className="animate-fade-up animate-delay-2 max-w-2xl text-base text-white/90">
                {description}
              </p>
            )}
          </div>
          {children && (
            <div className="animate-fade-up animate-delay-3 shrink-0 lg:ml-auto lg:self-end">{children}</div>
          )}
        </div>
      </div>

      {/* Satu aksen identitas: garis emas tipis di tepi bawah header */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gold/90"
      />
    </header>
  );
}
