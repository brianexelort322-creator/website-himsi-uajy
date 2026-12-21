import type { ReactNode } from 'react';
import Image from 'next/image';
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
      {/* Cahaya radial halus di sisi kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 75% at 88% 18%, rgba(244,196,48,0.12) 0%, rgba(244,196,48,0) 62%), radial-gradient(ellipse 45% 65% at 100% 100%, rgba(160,24,38,0.45) 0%, rgba(160,24,38,0) 65%)',
        }}
      />

      {/* Pola grid tipis, memudar ke sisi kiri */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 85%)',
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 85%)',
        }}
      />

      {/* Watermark logo HIMSI di sisi kanan (desktop) */}
      <Image
        src="/images/logo-himsi.png"
        alt=""
        aria-hidden="true"
        width={326}
        height={320}
        sizes="360px"
        className="pointer-events-none absolute -right-8 top-1/2 hidden h-auto w-[320px] -translate-y-1/2 select-none opacity-[0.14] lg:block xl:w-[380px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-8 lg:px-8 lg:pt-10">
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
        className="absolute inset-x-0 bottom-0 h-[3px] bg-gold"
      />
    </header>
  );
}
