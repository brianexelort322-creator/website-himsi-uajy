'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { EventFaq } from '@/lib/types';

export default function FaqAccordion({ faqs }: { faqs: EventFaq[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink transition-colors hover:bg-surface-subtle"
            >
              <span className="text-sm sm:text-base">{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-maroon transition-[transform,rotate] duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div id={panelId} className="px-5 pb-5 text-sm leading-relaxed text-ink-muted">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
