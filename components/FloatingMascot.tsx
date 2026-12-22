'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Maskot Elang Jawa mengambang di pojok kanan bawah.
 * Berfungsi sebagai tombol kembali ke atas. Tersembunyi di /admin
 * dan saat posisi scroll masih di bagian paling atas.
 */
export default function FloatingMascot() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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

  const shown = visible && !pathname?.startsWith('/admin');

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-5 right-5 z-40 rounded-full transition-[opacity,transform] duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon ${
        shown ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <video
        ref={videoRef}
        src="/videos/maskot_elang.mp4"
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        className="h-16 w-16 object-contain mix-blend-multiply sm:h-20 sm:w-20 md:h-24 md:w-24"
      />
    </button>
  );
}
