'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

const MIN_OPACITY = 0.25;
/** Fraksi tinggi viewport: fade baru mulai setelah tepi atas section melewati batas ini. */
const START_RATIO = 0.08;

/**
 * Bungkus satu section konten halaman publik agar opacity-nya turun bertahap
 * (1 -> 0.25) setelah section melewati tepi atas layar, lalu kembali ke 1 saat
 * scroll ke atas. Hanya mengubah style.opacity langsung lewat requestAnimationFrame
 * (tanpa setState), dengan listener scroll { passive: true } yang hanya aktif
 * saat section terlihat. Nonaktif saat prefers-reduced-motion.
 */
export default function ScrollFadeSection({
  children,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);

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
      const start = window.innerHeight * START_RATIO;
      const passed = -rect.top - start;
      if (passed <= 0) {
        reset();
        return;
      }
      const progress = Math.min(passed / Math.max(rect.height - start, 1), 1);
      el.style.opacity = String(1 - (1 - MIN_OPACITY) * progress);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    // Listener scroll hanya aktif selama section terlihat agar tidak ada kerja per frame saat scroll jauh di bawah.
    let attached = false;
    const attach = () => {
      if (attached) return;
      attached = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      mq.addEventListener('change', onScroll);
      // Hitung ulang saat section kembali terlihat tanpa menunggu event scroll berikutnya.
      onScroll();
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
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
