import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Link2, MapPin } from 'lucide-react';
import HimsiLogo from '@/components/ui/HimsiLogo';
import SocialIcon from '@/components/ui/SocialIcon';
import Reveal from '@/components/public/Reveal';
import type { SiteSettings } from '@/lib/types';

const QUICK_LINKS = [
  { href: '/tentang', label: 'Tentang & Kepengurusan' },
  { href: '/program-kerja', label: 'Program Kerja & T-ArtS 4.0' },
  { href: '/peluang', label: 'Pengembangan Lomba & Magang' },
  { href: '/akademik', label: 'Jadwal Ujian & Akademik' },
  { href: '/berita', label: 'Berita & Dokumentasi' },
  { href: '/kontak', label: 'Kontak Resmi' },
  { href: '/merchandise', label: 'Merchandise & Pre-Order' },
] as const;

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default function Footer({ settings }: { settings: SiteSettings }) {
  const s = settings;
  const socialChannels = [
    { name: 'Instagram', handle: s.instagram_handle, href: s.instagram_url, brand: 'instagram' as const },
    { name: 'Facebook', handle: s.facebook_handle, href: s.facebook_url, brand: 'facebook' as const },
    { name: 'WhatsApp', handle: s.whatsapp_number, href: s.whatsapp_url, brand: 'whatsapp' as const },
    {
      name: 'YouTube',
      handle: s.youtube_channel || '@himsiuajy7005',
      href: s.youtube_url,
      brand: 'youtube' as const,
    },
  ].filter((channel) => channel.handle && isExternalUrl(channel.href));
  return (
    <footer className="border-t-[3px] border-gold bg-maroon-dark pb-20 text-white lg:pb-0">
      <div className="bg-maroon-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Merek */}
            <Reveal className="space-y-4 lg:col-span-4">
              <div className="flex items-center gap-3">
                <HimsiLogo variant="light" src={s.logo_url} className="h-11 w-11" />
                <div>
                  <div className="text-lg font-bold tracking-tight">HIMSI UAJY</div>
                  <div className="text-xs font-medium tabular-nums text-gold">
                    {s.cabinet_name}
                  </div>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white">
                Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta. Portal
                informasi resmi satu pintu bagi mahasiswa, mitra, dan peserta kompetisi.
              </p>
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                  <Image
                    src="/images/logo-uajy.png"
                    alt="Logo Universitas Atma Jaya Yogyakarta"
                    width={203}
                    height={240}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="text-xs leading-relaxed text-white/90">
                  Program Studi Sistem Informasi
                  <br />
                  Fakultas Teknologi Industri
                  <br />
                  Universitas Atma Jaya Yogyakarta
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-white/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.8} aria-hidden="true" />
                <span>{s.address}</span>
              </div>
            </Reveal>

            {/* Tautan cepat */}
            <Reveal delay={100} className="space-y-3 lg:col-span-3">
              <p className="font-sans text-sm font-bold text-gold">Tautan Cepat</p>
              <ul className="space-y-1 text-sm text-white">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center py-0.5 transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Kanal resmi */}
            <Reveal delay={100} className="space-y-3 lg:col-span-3">
              <p className="font-sans text-sm font-bold text-gold">Kanal Resmi</p>
              <ul className="space-y-1 text-sm text-white">
                {socialChannels.map((channel) => {
                  return (
                    <li key={channel.name}>
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold"
                      >
                        <SocialIcon
                          brand={channel.brand}
                          className="h-4 w-4 shrink-0 text-white/90 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-gold motion-reduce:transition-none"
                        />
                        <span>{channel.handle}</span>
                        <span className="sr-only">(membuka tab baru)</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            {/* Layanan */}
            <Reveal delay={200} className="space-y-3 lg:col-span-2">
              <p className="font-sans text-sm font-bold text-gold">Layanan</p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={s.aspirasi_form_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold text-maroon transition-colors hover:bg-gold-hover"
                >
                  Isi Form Aspirasi
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  href={s.short_link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Link2 className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.8} aria-hidden="true" />
                  {s.short_link_label}
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Signature chant resmi HIMSI UAJY */}
          <p className="mt-10 border-t border-white/15 pt-8 text-center font-display text-base font-bold sm:text-lg lg:text-left">
            <span className="font-semibold text-white/90">Red Warriors?</span>{' '}
            <span className="text-gold">Brave. Proud. HIMSI!</span>
          </p>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-6 text-center text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between lg:text-left">
            <p>
              Hak Cipta 2026 HIMSI UAJY, Himpunan Mahasiswa Sistem Informasi, Universitas Atma
              Jaya Yogyakarta.
            </p>
            <p className="flex items-center justify-center gap-4 sm:justify-end">
              <span className="tabular-nums">Periode Kepengurusan {s.period_label}</span>
              <Link
                href="/admin/login"
                className="inline-flex min-h-11 items-center text-white/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                Portal Pengurus
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
