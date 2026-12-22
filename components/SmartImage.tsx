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
  /** Atur "lazy" untuk gambar yang berada di slide tersembunyi. */
  loading?: 'eager' | 'lazy';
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
  loading,
}: SmartImageProps) {
  const initial = src && isAllowedRemote(src) ? src : fallback;
  const [current, setCurrent] = useState(initial);

  useEffect(() => {
    setCurrent(src && isAllowedRemote(src) ? src : fallback);
  }, [src, fallback]);

  // Jangan tambahkan `relative` bila pemanggil memberi posisi sendiri (mis. `absolute inset-0`);
  // dua kelas posisi sekaligus membuat `relative` menang dan bingkai gambar jadi setinggi 0.
  const hasPosition = /(?:^|\s)(?:static|fixed|absolute|relative|sticky)(?:\s|$)/.test(
    wrapperClassName ?? '',
  );

  return (
    <div className={cn('overflow-hidden bg-surface-subtle', !hasPosition && 'relative', wrapperClassName)}>
      <Image
        src={current}
        alt={alt}
        fill
        sizes={sizes}
        loading={loading}
        preload={priority}
        fetchPriority={priority ? 'high' : undefined}
        className={cn('object-cover', className)}
        onError={() => {
          if (current !== fallback) setCurrent(fallback);
        }}
      />
    </div>
  );
}
