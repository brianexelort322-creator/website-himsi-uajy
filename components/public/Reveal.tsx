'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Jeda animasi dalam milidetik untuk stagger ringan antarkartu (mis. 0, 100, 200). */
  delay?: number;
}

/**
 * Munculkan konten sekali saat masuk viewport: opacity 0 -> 1 dan geser
 * vertikal 24px (translate-y-6 -> 0), durasi 700ms dengan easing halus.
 * - IntersectionObserver threshold 0.1, berhenti setelah konten terlihat (triggerOnce).
 * - prefers-reduced-motion: konten langsung tampil tanpa animasi.
 * - Konten default terlihat, jadi tidak terjebak opacity-0 bila JavaScript lambat.
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') return;

    // Konten yang sudah terlihat saat halaman dimuat langsung tampil.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={visible && delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        'transition-[opacity,transform,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
