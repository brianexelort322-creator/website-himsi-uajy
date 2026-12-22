'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Eye, EyeOff, Pause, Play } from 'lucide-react';

interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/hero/slide-1.jpg',
    alt: 'Keluarga besar HIMSI UAJY berfoto bersama dalam Serah Terima Jabatan Lembaga Kemahasiswaan FTI UAJY',
    caption: 'Serah Terima Jabatan · Lembaga Kemahasiswaan FTI UAJY',
  },
  {
    src: '/images/hero/slide-2.jpg',
    alt: 'Pengurus HIMSI UAJY berfoto bersama di malam keakraban berlatar pendapa tradisional',
    caption: 'Malam keakraban · Keluarga HIMSI UAJY',
  },
  {
    src: '/images/hero/slide-3.jpg',
    alt: 'Pengurus HIMSI UAJY berkaus maroon berfoto di depan gedung kampus',
    caption: 'Kebersamaan pengurus · Red Warriors',
  },
  {
    src: '/images/hero/slide-4.jpg',
    alt: 'Pengurus HIMSI UAJY berkaus maroon berfoto di halaman gedung',
    caption: 'Keluarga HIMSI UAJY · Red Warriors',
  },
];

const SLIDE_DURATION_MS = 5500;

export default function HeroSlideshow({ children }: { children?: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(SLIDE_DURATION_MS);
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [runId, setRunId] = useState(0);
  const [hideHeroContent, setHideHeroContent] = useState(false);

  // Slideshow hanya berhenti lewat tombol jeda pengguna, bukan saat kursor di atas foto.
  const paused = userPaused;

  // Hormati preferensi pengguna: kurangi gerakan.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Ganti foto otomatis tiap 5,5 detik. Saat dijeda lewat tombol, waktu tersisa disimpan
  // dan dilanjutkan dari titik yang sama ketika slideshow berjalan lagi.
  useEffect(() => {
    if (reduced || paused) return;
    const startedAt = performance.now();
    const wait = remainingRef.current;
    let finished = false;
    const timer = window.setTimeout(() => {
      finished = true;
      remainingRef.current = SLIDE_DURATION_MS;
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, wait);
    return () => {
      window.clearTimeout(timer);
      if (!finished) {
        const elapsed = performance.now() - startedAt;
        remainingRef.current = Math.max(wait - elapsed, 0);
      }
    };
  }, [active, paused, reduced, runId]);

  // Scroll-linked parallax: latar bergerak turun lebih lambat dari konten (rasio 0.35x).
  useEffect(() => {
    const bg = bgRef.current;
    const section = rootRef.current?.closest('section');
    if (!bg || !section) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const reset = () => {
      bg.style.removeProperty('transform');
    };

    const update = () => {
      frame = 0;
      if (mq.matches) {
        reset();
        return;
      }
      const rect = section.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      const scrolled = Math.min(Math.max(-rect.top, 0), rect.height);
      bg.style.transform = `translate3d(0, ${(scrolled * 0.35).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    // Hanya pasang listener scroll saat hero terlihat di layar; lepas saat keluar.
    let attached = false;
    const attach = () => {
      if (attached) return;
      attached = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      mq.addEventListener('change', onScroll);
    };
    const detach = () => {
      if (!attached) return;
      attached = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onScroll);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) attach();
          else detach();
        },
        { rootMargin: '80px 0px' },
      );
      observer.observe(section);
    } else {
      attach();
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      detach();
      reset();
    };
  }, []);

  const goTo = (index: number) => {
    remainingRef.current = SLIDE_DURATION_MS;
    setActive(index);
    setRunId((n) => n + 1);
  };

  return (
    <div ref={rootRef} className="relative overflow-hidden [contain:paint]">
      {/* Lapisan belakang: foto + overlay maroon, bergerak 0.35x kecepatan scroll */}
      <div
        ref={bgRef}
        className="absolute inset-x-0 -top-[35%] h-[135%] will-change-transform"
      >
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === active;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[900ms] ease-in-out motion-reduce:transition-none ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Image
                  src={slide.src}
                  alt={isActive ? slide.alt : ''}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  sizes="100vw"
                  className="object-cover object-[50%_80%]"
                />
              </div>
            );
          })}
        </div>

        {/* Overlay gradien maroon: pekat di kiri, terbuka di kanan */}
        <div
          className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(67,0,0,0.80)_0%,rgba(99,0,0,0.68)_60%,rgba(67,0,0,0.78)_100%)] transition-opacity duration-300 motion-reduce:transition-none lg:bg-[linear-gradient(90deg,rgba(67,0,0,0.92)_0%,rgba(99,0,0,0.82)_34%,rgba(99,0,0,0.72)_55%,rgba(99,0,0,0.45)_100%)] ${
            hideHeroContent ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Teks hero: disembunyikan saat mode foto penuh aktif */}
      <div
        aria-hidden={hideHeroContent || undefined}
        className={`relative h-full transition-opacity duration-300 motion-reduce:transition-none ${
          hideHeroContent ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {children}
      </div>

      {/* Indikator, kontrol jeda, dan keterangan */}
      <div className="absolute inset-x-0 bottom-[calc(65px+env(safe-area-inset-bottom))] z-20 lg:bottom-0">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-3 px-5 pb-0 lg:px-8 lg:pb-6">
          <div className="flex items-center" role="group" aria-label="Pilih foto latar hero">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Tampilkan foto ${index + 1}: ${slide.caption}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                >
                  <span className="relative block h-1 w-8 overflow-hidden rounded-full bg-white/35 sm:w-12">
                    {isActive ? (
                      <span
                        key={`${active}-${runId}`}
                        className="hero-progress-fill absolute inset-0 block rounded-full bg-gold"
                        style={
                          reduced
                            ? { animation: 'none', transform: 'scaleX(1)' }
                            : { animationPlayState: paused ? 'paused' : 'running' }
                        }
                      />
                    ) : index < active ? (
                      <span className="absolute inset-0 block rounded-full bg-gold" />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>

          {!reduced && (
            <button
              type="button"
              onClick={() => setUserPaused((value) => !value)}
              aria-label={userPaused ? 'Lanjutkan slideshow foto' : 'Jeda slideshow foto'}
              aria-pressed={userPaused}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-maroon-dark/80 text-white transition-colors hover:bg-maroon-dark"
            >
              {userPaused ? (
                <Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setHideHeroContent((value) => !value)}
            aria-label={
              hideHeroContent ? 'Tampilkan kembali teks hero' : 'Tampilkan foto penuh'
            }
            aria-pressed={hideHeroContent}
            title={
              hideHeroContent ? 'Tampilkan kembali teks hero' : 'Tampilkan foto penuh'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-maroon-dark/80 text-white transition-colors hover:bg-maroon-dark"
          >
            {hideHeroContent ? (
              <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <p className="ml-auto hidden max-w-[45%] truncate rounded-full bg-maroon-dark/80 px-3 py-1.5 text-xs text-white/90 md:block">
            {HERO_SLIDES[active]?.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
