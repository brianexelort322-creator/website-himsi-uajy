'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Maskot Elang Jawa mengambang di pojok kanan bawah.
 * Berfungsi sebagai tombol kembali ke atas. Tersembunyi di /admin.
 */
export default function FloatingMascot() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reducedMotion, pathname]);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 right-5 z-40 rounded-full transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
    >
      <video
        ref={videoRef}
        src="/videos/maskot_elang2.mp4"
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        className="h-20 w-20 object-contain mix-blend-multiply sm:h-24 sm:w-24 md:h-28 md:w-28"
      />
    </button>
  );
}
