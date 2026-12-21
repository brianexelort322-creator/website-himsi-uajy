'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { EventFaq } from '@/lib/types';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function FaqAccordion({ faqs }: { faqs: EventFaq[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const reduce = useReducedMotion();

  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        const buttonId = `faq-button-${faq.id}`;
        return (
          <div key={faq.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink transition-colors hover:bg-surface-subtle"
            >
              <span className="text-sm sm:text-base">{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-maroon transition-[transform,rotate] duration-200 motion-reduce:transition-none ${
                  isOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.24, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 text-sm leading-relaxed text-ink-muted">
                {faq.answer}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
