'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Pita chant resmi HIMSI UAJY: latar maroon gelap, pola geometris tipis,
 * aksen garis emas, dan fade-up ringan saat masuk viewport.
 */
export default function ChantBand({ periodLabel }: { periodLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="chant-himsi" className="bg-maroon-grid">
      <div className="relative overflow-hidden bg-maroon-dark">
        {/* Pola titik geometris super halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:20px_20px]"
        />
        {/* Aksen garis emas di kiri dan atas */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gold" />
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-gold/80" />

        <div
          ref={ref}
          className={`relative mx-auto flex max-w-[1280px] flex-col items-center gap-2 px-5 py-7 text-center transition-[transform,translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8 lg:py-8 lg:text-left ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
              Semangat Kabinet {periodLabel}
            </p>
            <h2
              id="chant-himsi"
              className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight sm:text-xl lg:text-2xl"
            >
              <span className="text-white/90">Red Warriors?</span>{' '}
              <span className="text-gold">Brave. Proud. HIMSI!</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm lg:text-right">
            Satu suara, satu langkah: berani mengambil peran, bangga pada prodi Sistem Informasi,
            dan berkarya nyata untuk HIMSI UAJY.
          </p>
        </div>
      </div>
    </section>
  );
}
