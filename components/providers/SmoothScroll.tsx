'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Sinkronkan GSAP ScrollTrigger dengan Lenis dan segarkan posisi pemicu
 * setiap kali rute publik berubah. Smooth scroll tetap menghormati
 * prefers-reduced-motion lewat opsi respectReducedMotion milik Lenis.
 */
function ScrollSync() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!lenis) return;
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);
    return () => {
      lenis.off('scroll', onScroll);
    };
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    const frame = window.requestAnimationFrame(() => {
      // Reset posisi Lenis ke atas saat rute berubah (kecuali menuju anchor #...).
      if (!window.location.hash) {
        lenis.scrollTo(0, { immediate: true, force: true });
      }
      lenis.resize();
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [lenis, pathname]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        respectReducedMotion: true,
      }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
