'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const MIN_OPACITY = 0.25;

/**
 * Bungkus satu blok/section halaman publik agar opacity-nya turun bertahap
 * (1 -> 0.25) saat blok mulai keluar lewat atas layar, lalu kembali ke 1 saat
 * scroll ke atas. Hanya mengubah style.opacity langsung lewat requestAnimationFrame
 * (tanpa setState), dengan listener scroll { passive: true } yang hanya aktif
 * saat blok terlihat. Nonaktif saat prefers-reduced-motion.
 */
export default function ScrollFadeSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const reset = () => {
      el.style.removeProperty('opacity');
    };

    const update = () => {
      frame = 0;
      if (mq.matches) {
        reset();
        return;
      }
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
      if (progress <= 0) {
        reset();
        return;
      }
      el.style.opacity = String(1 - (1 - MIN_OPACITY) * progress);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    // Listener scroll hanya aktif selama blok terlihat agar tidak ada kerja per frame saat scroll jauh di bawah.
    let attached = false;
    const attach = () => {
      if (attached) return;
      attached = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      mq.addEventListener('change', onScroll);
    };
    const detach = () => {
      if (!attached) return;
      attached = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onScroll);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) attach();
          else detach();
        },
        { rootMargin: '80px 0px' },
      );
      observer.observe(el);
    } else {
      attach();
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      detach();
      reset();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ willChange: 'opacity' }}>
      {children}
    </div>
  );
}
