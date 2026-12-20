import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/**
 * Kepala halaman publik bergaya maroon berlapis:
 * gradasi diagonal, pola titik tipis, glow kanan atas, watermark tipografi,
 * breadcrumb, dan aksen garis emas di tepi bawah.
 */
export default function PageHeader({
  title,
  description,
  section,
  watermark,
  children,
}: {
  title: string;
  description?: string;
  /** Nama halaman singkat untuk breadcrumb, mis. "Tentang". */
  section?: string;
  /** Teks watermark opsional; default uppercase dari prop section. */
  watermark?: string;
  children?: ReactNode;
}) {
  const crumbLabel = section ?? title;
  const watermarkText = (watermark ?? section ?? '').toUpperCase();

  return (
    <header className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#630000_0%,#430000_100%)] pb-14 text-white lg:pb-16">
      {/* Pola titik geometris tipis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1.2px,transparent_1.2px)] [background-size:22px_22px]"
      />
      {/* Glow radial #8A1C1C di sudut kanan atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-[460px] w-[460px] bg-[radial-gradient(circle,rgba(138,28,28,0.5)_0%,transparent_70%)]"
      />
      {/* Watermark tipografi kanan */}
      {watermarkText && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(3.5rem,9vw,7.5rem)] font-extrabold uppercase leading-none tracking-tight text-white/[0.09] sm:block lg:right-8"
        >
          {watermarkText}
        </span>
      )}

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

      {/* Aksen garis emas tipis yang memudar di kedua sisi */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(247,207,26,0.9)_50%,transparent_100%)]"
      />
    </header>
  );
}
