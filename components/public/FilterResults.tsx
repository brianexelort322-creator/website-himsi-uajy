'use client';

import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Bungkus daftar hasil filter agar berganti dengan fade singkat saat filter
 * berubah. Nonaktif saat prefers-reduced-motion aktif.
 */
export default function FilterResults({
  resultsKey,
  children,
  className = '',
}: {
  resultsKey: string;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={resultsKey}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -4 }}
        transition={reduce ? { duration: 0 } : { duration: 0.18, ease: EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
