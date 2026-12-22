'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Lapisan tengah hero: saat section hero digulir keluar layar, teks dan CTA
 * memudar halus (1 -> 0.25) dan bergeser vertikal sangat tipis.
 * Hanya memakai transform dan opacity; nonaktif saat prefers-reduced-motion.
 */
export default function HeroTextFx({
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
    const section = el.closest('section');
    if (!section) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const reset = () => {
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
    };

    const update = () => {
      frame = 0;
      if (mq.matches) {
        reset();
        return;
      }
      const rect = section.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
      if (progress <= 0) {
        reset();
        return;
      }
      el.style.opacity = String(1 - 0.75 * progress);
      el.style.transform = `translate3d(0, ${(-16 * progress).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    // Listener scroll hanya aktif selama hero terlihat agar tidak ada kerja per frame saat scroll jauh di bawah.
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
      observer.observe(section);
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
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}
