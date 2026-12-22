import {
  Clock,
  ExternalLink,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import CopyButton from '@/components/public/CopyButton';
import Reveal from '@/components/public/Reveal';
import SocialIcon from '@/components/ui/SocialIcon';
import { getSiteSettings } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Kontak',
  description:
    'Kontak resmi, saluran aspirasi, dan kemitraan HIMSI UAJY Kabinet Red Warriors 2026/2027.',
  path: '/kontak',
});

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function KontakPage() {
  const s = await getSiteSettings();

  const officialEmail = s.official_email || s.partnership_email;
  const partnershipEmail = s.partnership_email || s.official_email;
  const mapsEmbedSafe = isExternalUrl(s.maps_embed_url);
  const waExternal = isExternalUrl(s.whatsapp_url);
  const mailtoHref = `mailto:${officialEmail}?subject=Kontak%20HIMSI%20UAJY%20${encodeURIComponent(s.period_label)}`;
  const partnershipMailto = `mailto:${partnershipEmail}?subject=Pengajuan%20Kemitraan%20HIMSI%20UAJY`;

  const socialChannels = [
    {
      name: 'Instagram',
      handle: s.instagram_handle,
      description: 'Dokumentasi kegiatan & info terbaru',
      href: s.instagram_url,
      brand: 'instagram' as const,
    },
    {
      name: 'TikTok',
      handle: '@himsi.uajy',
      description: 'Konten kreatif & keseharian himpunan',
      href: 'https://www.tiktok.com/@himsi.uajy?is_from_webapp=1&sender_device=pc',
      brand: 'tiktok' as const,
    },
    {
      name: 'LinkedIn',
      handle: 'HIMSI UAJY',
      description: 'Profil organisasi & jejaring profesional',
      href: 'https://www.linkedin.com/company/himsi-uajy?originalSubdomain=id',
      brand: 'linkedin' as const,
    },
    {
      name: 'YouTube',
      handle: s.youtube_channel || '@himsiuajy7005',
      description: 'Dokumentasi & aftermovie kegiatan',
      href: s.youtube_url,
      brand: 'youtube' as const,
    },
    {
      name: 'Facebook',
      handle: s.facebook_handle,
      description: 'Halaman resmi & pengumuman organisasi',
      href: s.facebook_url,
      brand: 'facebook' as const,
    },
  ].filter((channel) => channel.handle && isExternalUrl(channel.href));

  return (
    <div className="bg-surface">
      <PageHeader
        title="Kontak Resmi, Aspirasi & Kemitraan"
        description={`Satu pintu informasi dan komunikasi resmi HIMSI UAJY ${s.cabinet_name} ${s.period_label}. Hubungi pengurus, sampaikan aspirasi, atau ajak kami bermitra.`}
        section="Kontak"
      />

      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] px-5 pb-10 pt-12 lg:px-8 lg:pt-16">
        {/* 1. Card terpadu: kontak resmi (kiri) & media sosial (kanan) */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Kolom kiri: kontak resmi */}
              <section
                aria-labelledby="kontak-resmi"
                className="p-6 sm:p-8"
              >
                <div>
                  <h2 id="kontak-resmi" className="text-xl font-bold text-ink">
                    Kontak Resmi HIMSI UAJY
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    Saluran resmi organisasi untuk informasi umum, kerja sama, dan keperluan
                    administrasi mahasiswa.
                  </p>
                </div>

                <dl className="mt-6 divide-y divide-border">
                  {/* Email resmi */}
                  <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={1.9} aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-xs font-semibold text-ink-muted">
                          Email Resmi
                        </dt>
                        <dd className="mt-0.5 truncate text-sm font-semibold text-ink">
                          {officialEmail ? (
                            <a
                              href={mailtoHref}
                              className="transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-maroon motion-reduce:transition-none"
                            >
                              {officialEmail}
                            </a>
                          ) : (
                            'Belum diatur'
                          )}
                        </dd>
                      </div>
                    </div>
                    {officialEmail && (
                      <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                        <CopyButton
                          value={officialEmail}
                          label="Salin alamat email resmi HIMSI UAJY"
                          toastLabel="Alamat email resmi disalin"
                        />
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-maroon bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-maroon-tint motion-reduce:transition-none"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                          Kirim Email
                        </a>
                      </div>
                    )}
                  </div>

                  {/* WhatsApp resmi */}
                  <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={1.9} aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-xs font-semibold text-ink-muted">
                          WhatsApp Resmi
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold tabular-nums text-ink">
                          {s.whatsapp_number || 'Belum diatur'}
                        </dd>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                      {s.whatsapp_number && (
                        <CopyButton
                          value={s.whatsapp_number}
                          label="Salin nomor WhatsApp resmi HIMSI UAJY"
                          toastLabel="Nomor WhatsApp resmi disalin"
                        />
                      )}
                      {waExternal && (
                        <a
                          href={s.whatsapp_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-maroon-dark motion-reduce:transition-none"
                        >
                          Chat WhatsApp
                          <ExternalLink className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                          <span className="sr-only">(membuka tab baru)</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Jam layanan */}
                  <div className="flex items-start gap-3 py-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={1.9} aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-ink-muted">
                        Jam Layanan Sekretariat
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-ink">
                        {s.service_hours || 'Belum diatur'}
                      </dd>
                    </div>
                  </div>

                  {/* Alamat */}
                  <div className="flex items-start gap-3 py-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={1.9} aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-ink-muted">
                        Alamat Sekretariat
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-ink">{s.address}</dd>
                    </div>
                  </div>
                </dl>
              </section>

              {/* Kolom kanan: media sosial resmi */}
              <section
                aria-labelledby="media-sosial-resmi"
                className="space-y-4 bg-[#6B0F1A] p-6 text-white sm:p-8"
              >
                <div>
                  <h2 id="media-sosial-resmi" className="text-xl font-bold text-white">
                    Media Sosial Resmi
                  </h2>
                  <p className="mt-1 text-sm text-white/75">
                    Lima kanal media sosial resmi HIMSI UAJY.
                  </p>
                </div>
                {socialChannels.length === 0 ? (
                  <p className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs text-white/75">
                    Tautan media sosial belum diatur oleh pengurus.
                  </p>
                ) : (
                  <div className="divide-y divide-white/15 border-y border-white/15">
                    {socialChannels.map((channel) => {
                      return (
                        <a
                          key={channel.name}
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex min-h-[4rem] items-center justify-between gap-3 overflow-hidden px-3 py-3 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/10 focus-visible:bg-white/10 motion-reduce:transition-none"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#F4C430] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                          />
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white/15 motion-reduce:transition-none">
                              <SocialIcon brand={channel.brand} className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-bold text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none">
                                {channel.name}
                              </span>
                              <span className="block truncate text-xs text-white/75">
                                {channel.handle} · {channel.description}
                              </span>
                            </span>
                          </span>
                          <ExternalLink
                            className="h-4 w-4 shrink-0 text-white/70 transition-[transform,translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4C430] group-focus-visible:text-[#F4C430] motion-reduce:transition-none motion-reduce:transform-none"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span className="sr-only">(membuka tab baru)</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          </div>
        </Reveal>

        {/* 2. Saluran aspirasi mahasiswa SI */}
        <Reveal delay={100}>
          <section
            id="aspirasi"
            aria-labelledby="saluran-aspirasi"
            className="relative mt-6 scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-maroon-tint p-6 sm:p-8"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 lg:max-w-2xl">
                <h2 id="saluran-aspirasi" className="text-xl font-bold text-ink">
                  Saluran Aspirasi Mahasiswa SI
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Sampaikan saran terkait perkuliahan, fasilitas laboratorium, maupun program kerja
                  HIMSI UAJY secara langsung dan terstruktur.
                </p>
                <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon" strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    Catatan privasi: situs ini tidak menyimpan data aspirasi. Seluruh isian formulir
                    dikelola aman melalui Google Form resmi HIMSI UAJY.
                  </span>
                </div>
              </div>
              <div className="lg:shrink-0">
                {isExternalUrl(s.aspirasi_form_url) ? (
                  <a
                    href={s.aspirasi_form_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-bold text-status-urgent-ink transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold-hover motion-reduce:transition-none lg:w-auto"
                  >
                    Isi Form Aspirasi
                    <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                ) : (
                  <p className="rounded-xl border border-border bg-white p-3 text-xs text-ink-muted">
                    Tautan Google Form aspirasi belum diatur oleh pengurus.
                  </p>
                )}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Strip kemitraan full-width */}
        <Reveal delay={100}>
          <section
            aria-labelledby="kemitraan-studi-banding"
            className="mt-6 rounded-2xl border border-border bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
                  <Handshake className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h2 id="kemitraan-studi-banding" className="text-lg font-bold text-ink">
                    Kemitraan &amp; Studi Banding
                  </h2>
                  <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-muted">
                    Terbuka untuk <strong className="font-semibold text-ink">Sponsor</strong>,{' '}
                    <strong className="font-semibold text-ink">Media Partner</strong>, dan{' '}
                    <strong className="font-semibold text-ink">Studi Banding</strong> antarhimpunan
                    mahasiswa. Hubungi kontak resmi organisasi.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                {partnershipEmail && (
                  <a
                    href={partnershipMailto}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-maroon bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-maroon-tint motion-reduce:transition-none"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    Ajukan via Email
                  </a>
                )}
                {waExternal && (
                  <a
                    href={s.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-maroon-dark motion-reduce:transition-none"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    Hubungi WhatsApp
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                )}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 3. Lokasi sekretariat (paling bawah) */}
        <Reveal delay={100}>
          <section
            aria-labelledby="lokasi-sekretariat"
            className="mt-6 space-y-4 rounded-2xl border border-border bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon">
                  <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  Lokasi Sekretariat
                </p>
                <h2 id="lokasi-sekretariat" className="mt-1 text-xl font-bold text-ink">
                  Kampus 3 Gedung Bonaventura UAJY
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Jl. Babarsari No. 43, Yogyakarta
                </p>
              </div>
              {isExternalUrl(s.maps_url) && (
                <a
                  href={s.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-lg border border-maroon bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-maroon-tint motion-reduce:transition-none"
                >
                  Buka di Google Maps
                  <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              )}
            </div>

            {mapsEmbedSafe && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-subtle">
                <iframe
                  src={s.maps_embed_url}
                  title="Peta lokasi Kampus 3 Gedung Bonaventura UAJY"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            )}
          </section>
        </Reveal>
      </ScrollFadeSection>
    </div>
  );
}
