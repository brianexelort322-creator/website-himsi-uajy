import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/**
 * Kepala halaman publik.
 * Latar maroon dengan gradasi halus, glow emas tipis, grid halus, dan
 * watermark logo HIMSI monokrom. Satu garis emas tegas di tepi bawah.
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
    <header className="relative isolate overflow-hidden pb-14 text-white lg:pb-16">
      {/* Gradasi dasar maroon + glow emas lembut di sisi kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: '#4A0A12',
          backgroundImage:
            'radial-gradient(ellipse 55% 75% at 88% 18%, rgba(244,196,48,0.10) 0%, rgba(244,196,48,0) 62%), linear-gradient(135deg, #4A0A12 0%, #6B0F1A 100%)',
        }}
      />

      {/* Pola grid tipis, memudar lembut ke sisi kiri */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage:
            'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0.25) 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0.25) 80%, transparent 100%)',
        }}
      />

      {/* Watermark logo HIMSI monokrom putih di sisi kanan (desktop) */}
      <Image
        src="/images/logo-himsi-white.png"
        alt=""
        aria-hidden="true"
        width={326}
        height={320}
        sizes="360px"
        className="pointer-events-none absolute right-6 top-1/2 hidden h-auto w-[320px] -translate-y-1/2 rotate-[6deg] select-none opacity-[0.22] lg:block xl:right-10 xl:w-[380px]"
        style={{
          filter:
            'drop-shadow(0 0 18px rgba(244,196,48,0.55)) drop-shadow(0 0 48px rgba(244,196,48,0.35)) drop-shadow(0 0 80px rgba(255,255,255,0.18))',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 60% 40%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, transparent 88%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 60% 40%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, transparent 88%)',
        }}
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

        <div
          aria-hidden="true"
          className="animate-fade-up animate-delay-1 mt-6 h-[3px] w-10 rounded-full bg-[#F4C430]"
        />

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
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

      {/* Satu aksen identitas: garis emas di tepi bawah header */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#F4C430]"
      />
    </header>
  );
}
