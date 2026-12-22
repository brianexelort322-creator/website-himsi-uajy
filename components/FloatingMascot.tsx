'use client';

import { usePathname } from 'next/navigation';

/**
 * Maskot Elang Jawa mengambang di pojok kanan bawah.
 * Berfungsi sebagai tombol kembali ke atas. Tersembunyi di /admin.
 * Memakai WebP animasi agar latar transparan tetap terjaga.
 */
export default function FloatingMascot() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-5 z-40 rounded-full transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon lg:bottom-5"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/maskot_elang_final.webp"        alt=""
        width={160}
        height={160}
        aria-hidden="true"
        draggable={false}
        className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-28 md:w-28"
      />
    </button>
  );
}
