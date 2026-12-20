'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

interface SmartImageProps {
  /** URL utama, biasanya dari Supabase Storage (bisa kosong). */
  src?: string | null;
  /** Gambar lokal di /public/images bila URL utama kosong atau gagal dimuat. */
  fallback: string;
  alt: string;
  /** Kelas untuk bingkai pembungkus (atur rasio di sini, mis. aspect-[4/3]). */
  wrapperClassName?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

function isAllowedRemote(src: string): boolean {
  return src.startsWith('/') || /^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//.test(src);
}

/**
 * Memprioritaskan URL Supabase Storage dan otomatis mundur ke gambar lokal
 * di /public/images bila URL kosong, tidak diizinkan, atau gagal dimuat.
 */
export default function SmartImage({
  src,
  fallback,
  alt,
  wrapperClassName,
  className,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}: SmartImageProps) {
  const initial = src && isAllowedRemote(src) ? src : fallback;
  const [current, setCurrent] = useState(initial);

  useEffect(() => {
    setCurrent(src && isAllowedRemote(src) ? src : fallback);
  }, [src, fallback]);

  return (
    <div className={cn('relative overflow-hidden bg-surface-subtle', wrapperClassName)}>
      <Image
        src={current}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover', className)}
        onError={() => {
          if (current !== fallback) setCurrent(fallback);
        }}
      />
    </div>
  );
}
