import { Bebas_Neue } from 'next/font/google';
import Reveal from '@/components/public/Reveal';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

/**
 * Pita chant resmi HIMSI UAJY: latar maroon gelap, pola geometris tipis,
 * aksen garis emas, dan fade-up ringan saat masuk viewport lewat Reveal.
 */
export default function ChantBand() {
  return (
    <section aria-labelledby="chant-himsi">
      <div className="relative overflow-hidden bg-maroon-dark">
        {/* Satu aksen identitas: garis emas tipis di tepi atas */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gold" />

        <Reveal className="relative mx-auto flex max-w-[1280px] items-center justify-center px-5 py-5 text-center md:py-6">
          <h2
            id="chant-himsi"
            className={`${bebasNeue.variable} font-display text-center text-[clamp(1.75rem,4.5vw,4rem)] font-normal leading-none tracking-wide`}
          >
            <span className="text-white">Red Warriors?</span>{' '}
            <span className="text-gold">Brave. Proud. HIMSI!</span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
