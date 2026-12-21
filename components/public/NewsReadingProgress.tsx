'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Bilah progres baca di bawah navbar pada halaman detail berita.
 * Mengikuti progres gulir artikel memakai GSAP ScrollTrigger.
 */
export default function NewsReadingProgress({
  targetId = 'article-body',
}: {
  targetId?: string;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      const update = () => {
        const rect = target.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const progress = total <= 0 ? 1 : Math.min(Math.max(-rect.top / total, 0), 1);
        bar.style.transform = `scaleX(${progress})`;
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: target,
            start: 'top 96px',
            end: 'bottom bottom',
            scrub: 0.3,
          },
        },
      );
    });
    return () => ctx.revert();
  }, [targetId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-30 h-0.5"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gold"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
