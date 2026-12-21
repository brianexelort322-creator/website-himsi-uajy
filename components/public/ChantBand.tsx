import Reveal from '@/components/public/Reveal';

/**
 * Pita chant resmi HIMSI UAJY: latar maroon gelap, pola geometris tipis,
 * aksen garis emas, dan fade-up ringan saat masuk viewport lewat Reveal.
 */
export default function ChantBand({ periodLabel }: { periodLabel: string }) {
  return (
    <section aria-labelledby="chant-himsi">
      <div className="relative overflow-hidden bg-maroon-dark">
        {/* Satu aksen identitas: garis emas tipis di tepi atas */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-gold/80" />

        <Reveal className="relative mx-auto flex max-w-[1280px] flex-col items-center gap-2 px-5 py-7 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8 lg:py-8 lg:text-left">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-white/75">
              Semangat Kabinet {periodLabel}
            </p>
            <h2
              id="chant-himsi"
              className="font-display text-lg font-extrabold leading-tight sm:text-xl lg:text-2xl"
            >
              <span className="text-white/90">Red Warriors?</span>{' '}
              <span className="text-gold">Brave. Proud. HIMSI!</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm lg:text-right">
            Satu suara, satu langkah: berani mengambil peran, bangga pada prodi Sistem Informasi,
            dan berkarya nyata untuk HIMSI UAJY.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
