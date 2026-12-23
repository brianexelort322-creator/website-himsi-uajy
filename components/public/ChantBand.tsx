'use client';

import { useState } from 'react';
import { Bebas_Neue } from 'next/font/google';
import Reveal from '@/components/public/Reveal';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const CHANT_WORDS = ['Brave.', 'Proud.', 'HIMSI!'] as const;

/**
 * Pita chant resmi HIMSI UAJY: latar maroon gelap, pola geometris tipis,
 * aksen garis emas, dan fade-up ringan saat masuk viewport lewat Reveal.
 * Interaktif: klik untuk membuka "Brave. Proud. HIMSI!" satu per satu.
 */
export default function ChantBand() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section aria-labelledby="chant-himsi">
      <div className="relative overflow-hidden bg-maroon-dark">
        {/* Satu aksen identitas: garis emas tipis di tepi atas */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gold" />

        <Reveal className="relative mx-auto flex max-w-[1280px] items-center justify-center px-5 py-4 text-center md:py-5">
          <h2
            id="chant-himsi"
            className={`${bebasNeue.variable} font-display text-center text-[clamp(1.75rem,4.5vw,4rem)] font-normal leading-none tracking-wide`}
          >
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-expanded={revealed}
              aria-label={
                revealed
                  ? 'Red Warriors? Brave. Proud. HIMSI!. Klik untuk memutar ulang'
                  : 'Red Warriors? Klik untuk menampilkan slogan'
              }
              className="group inline-flex max-w-full cursor-pointer flex-col items-center gap-1.5 rounded-lg px-3 py-2 transition-transform duration-300 ease-out hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              <span className="flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-0">
                <span className="relative inline-block overflow-hidden px-1 text-white">
                  Red Warriors?
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-[160%] skew-x-[-20deg] bg-[linear-gradient(105deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%)] transition-transform duration-700 ease-out group-hover:translate-x-[160%] motion-reduce:hidden"
                  />
                </span>

                {revealed &&
                  CHANT_WORDS.map((word, index) => (
                    <span
                      key={word}
                      aria-hidden="true"
                      className="animate-chant-word inline-block text-gold motion-reduce:animate-none"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      {word}
                    </span>
                  ))}
              </span>

              <span
                aria-hidden="true"
                className={`text-[11px] font-sans font-medium tracking-[0.18em] text-white/55 uppercase transition-opacity duration-300 motion-reduce:transition-none sm:text-xs ${
                  revealed ? 'opacity-0' : 'opacity-100 group-hover:text-white/80'
                }`}
              >
                Klik untuk lanjut →
              </span>
            </button>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
