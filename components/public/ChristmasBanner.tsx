'use client';

import { useEffect, useState } from 'react';
import { Snowflake, Star, X } from 'lucide-react';

const STORAGE_KEY = 'himsi-christmas-banner-dismissed';

export default function ChristmasBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === '1') {
        setVisible(false);
      }
    } catch {
      // sessionStorage tidak tersedia; tampilkan banner saja.
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Abaikan bila sessionStorage diblokir.
    }
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Ucapan Hari Natal HIMSI UAJY"
      className="relative overflow-hidden border-b border-gold/50 bg-[linear-gradient(90deg,#2f4a34_0%,#430000_50%,#2f4a34_100%)] text-white"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent" />
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-2 px-3 py-2 sm:gap-3 sm:px-6">
        <Snowflake className="hidden h-3.5 w-3.5 shrink-0 text-gold sm:block" strokeWidth={1.8} aria-hidden="true" />
        <p className="text-center text-[11px] font-medium leading-snug tracking-wide text-white/95 sm:text-xs md:text-[13px]">
          <Star className="mr-1 inline h-3 w-3 text-gold sm:hidden" strokeWidth={1.8} aria-hidden="true" />
          Selamat Hari Natal 2026 &amp; Menyongsong Tahun Baru 2027 &mdash; HIMSI UAJY
          <Star className="ml-1 inline h-3 w-3 text-gold sm:hidden" strokeWidth={1.8} aria-hidden="true" />
        </p>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup ucapan Natal"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
