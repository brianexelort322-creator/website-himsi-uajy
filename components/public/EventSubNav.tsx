'use client';

import type { MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';

export interface EventSubNavItem {
  id: string;
  label: string;
}

/**
 * Sub-navigasi lengket pada detail program kerja.
 * ScrollTrigger menandai bagian yang sedang dibaca; klik menggulir halus
 * lewat Lenis dengan offset di bawah navbar dan sub-navigasi.
 */
export default function EventSubNav({ items }: { items: EventSubNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  const lenis = useLenis();

  useEffect(() => {
    if (items.length === 0) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 140px',
          end: 'bottom 140px',
          onToggle: (self) => {
            if (self.isActive) setActive(item.id);
          },
        });
      }
    });
    return () => ctx.revert();
  }, [items]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    if (!lenis) return;
    event.preventDefault();
    // Offset sudah ditangani scroll-mt-32 pada tiap bagian tujuan.
    lenis.scrollTo(el);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-surface/95">
      <nav aria-label="Bagian program kerja" className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto py-1.5">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                  isActive
                    ? 'bg-maroon-tint text-maroon'
                    : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
