'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Kembalikan posisi scroll ke atas setiap kali rute berubah,
 * kecuali URL memiliki hash (#...) yang menandai target tertentu.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
