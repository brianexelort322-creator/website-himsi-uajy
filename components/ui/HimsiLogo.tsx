import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

const DEFAULT_LOGO = '/images/logo-himsi.png';

function resolveLogo(src?: string | null): string {
  if (!src) return DEFAULT_LOGO;
  if (src.startsWith('/')) return src;
  if (/^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//.test(src)) return src;
  return DEFAULT_LOGO;
}

/**
 * Logo HIMSI UAJY. Memakai file lokal /images/logo-himsi.png secara bawaan.
 * Bila admin mengunggah "Logo situs" di Pengaturan Situs, URL itu yang dipakai.
 */
export default function HimsiLogo({
  variant = 'dark',
  className = 'h-9 w-9',
  src,
}: {
  variant?: 'dark' | 'light';
  className?: string;
  src?: string | null;
}) {
  return (
    <Image
      src={resolveLogo(src)}
      alt=""
      width={326}
      height={320}
      className={cn(
        'shrink-0 object-contain',
        variant === 'light' && 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]',
        className,
      )}
    />
  );
}
