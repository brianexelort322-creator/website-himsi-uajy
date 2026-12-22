'use client';

import { useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { cn } from '@/lib/utils/cn';
import type { Member } from '@/lib/types';

const FALLBACK_PHOTO = '/images/workshop-uiux.jpg';
const SWIPE_THRESHOLD = 40;

function isUsablePhoto(src?: string | null): src is string {
  return typeof src === 'string' && src.trim().length > 0;
}

/**
 * Area foto kartu pengurus. Menampilkan foto formal lebih dulu dan, bila
 * pengurus punya foto non-formal, mengaktifkan geser (swipe) atau kontrol
 * panah/titik. Tanpa auto-slide.
 */
export default function MemberPhotoSlider({
  member,
  children,
}: {
  member: Member;
  children?: ReactNode;
}) {
  const nonformal = isUsablePhoto(member.photo_nonformal_url)
    ? member.photo_nonformal_url
    : null;
  const photos = [
    {
      src: member.photo_url,
      label: 'foto formal',
      alt: `${member.name}, ${member.position}`,
    },
    ...(nonformal
      ? [
          {
            src: nonformal,
            label: 'foto non-formal',
            alt: `${member.name}, ${member.position} (foto non-formal)`,
          },
        ]
      : []),
  ];
  const hasSlider = photos.length > 1;
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = (next: number) => {
    if (!hasSlider) return;
    setIndex(((next % photos.length) + photos.length) % photos.length);
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !hasSlider) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden bg-surface-subtle"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {photos.map((photo, photoIndex) => (
          <div
            key={photoIndex}
            className="relative h-full w-full shrink-0"
            aria-hidden={photoIndex !== index}
          >
            <SmartImage
              src={photo.src}
              fallback={photoIndex === 0 ? FALLBACK_PHOTO : photos[0]?.src || FALLBACK_PHOTO}
              alt={photo.alt}
              wrapperClassName="absolute inset-0"
              className="object-cover object-top [filter:saturate(0.75)] transition-[filter] duration-300 ease-out group-hover/card:[filter:none] motion-reduce:transition-none"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              loading={photoIndex === 0 ? undefined : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* Tint maroon tipis; hover menampilkan warna asli */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-maroon/10 mix-blend-multiply transition-opacity duration-300 ease-out group-hover/card:opacity-0 motion-reduce:transition-none"
      />

      {hasSlider && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-maroon/85 text-white shadow-md transition-colors hover:bg-maroon focus-visible:outline-gold"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-maroon/85 text-white shadow-md transition-colors hover:bg-maroon focus-visible:outline-gold"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </button>

          <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5">
            {photos.map((photo, photoIndex) => {
              const active = photoIndex === index;
              return (
                <button
                  key={photoIndex}
                  type="button"
                  onClick={() => go(photoIndex)}
                  aria-label={`Tampilkan ${photo.label}`}
                  aria-current={active ? 'true' : undefined}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                >
                  <span
                    className={cn(
                      'block h-2 rounded-full shadow-sm transition-all duration-300',
                      active ? 'w-5 bg-gold' : 'w-2 bg-white/80',
                    )}
                  />
                </button>
              );
            })}
          </div>
        </>
      )}

      {children}
    </div>
  );
}
