import Link from 'next/link';
import {
  ExternalLink,
  FolderOpen,
  PlayCircle,
} from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';
import ScrollFadeSection from '@/components/ScrollFadeSection';
import SmartImage from '@/components/SmartImage';
import Reveal from '@/components/public/Reveal';
import { EmptyState } from '@/components/ui/States';
import { getGalleries, getNews } from '@/lib/queries/public';
import { formatDateID, formatDeadlineDateID } from '@/lib/utils/format';
import { CARD_TITLE_CLASS } from '@/lib/utils/motion';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Berita',
  description:
    'Berita, prestasi, liputan kegiatan, dan galeri dokumentasi resmi HIMSI UAJY, Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta.',
  path: '/berita',
});

export default async function BeritaPage() {
  const [news, galleries] = await Promise.all([getNews(), getGalleries()]);
  const featured = news[0] ?? null;
  const rest = news.slice(1);

  return (
    <div className="bg-surface">
      <PageHeader
        title="Berita & Galeri Dokumentasi"
        description="Kabar prestasi mahasiswa, liputan kegiatan, serta tautan album dokumentasi resmi HIMSI UAJY."
        section="Berita"
      />

      <ScrollFadeSection as="section" className="mx-auto max-w-[1280px] space-y-12 px-5 py-10 lg:px-8">
        {!featured ? (
          <EmptyState
            title="Belum ada berita"
            description="Pengurus HIMSI UAJY belum menayangkan berita atau rilis pers. Silakan kembali lagi nanti."
          />
        ) : (
          <>
            <Reveal>
            <article className="group relative overflow-hidden rounded-2xl border border-border bg-white">
              <span aria-hidden="true" className="card-accent" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <Link
                  href={`/berita/${featured.slug}`}
                  className="block lg:col-span-6"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <SmartImage
                    src={featured.cover_url}
                    fallback="/images/workshop-uiux.jpg"
                    alt=""
                    wrapperClassName="aspect-video h-full w-full lg:aspect-auto lg:min-h-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </Link>
                <div className="flex flex-col justify-between gap-4 p-6 sm:p-8 lg:col-span-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-gold px-2.5 py-1 font-bold text-maroon">
                        Artikel Utama
                      </span>
                      <span className="rounded-md bg-maroon-tint px-2.5 py-1 font-semibold text-maroon">
                        {featured.category}
                      </span>
                      <span className="tabular-nums text-ink-muted">
                        {formatDeadlineDateID(featured.published_at)}
                      </span>
                    </div>
                    <h2 className={`text-2xl font-bold text-ink ${CARD_TITLE_CLASS}`}>
                      <Link href={`/berita/${featured.slug}`} className="text-inherit">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-ink-muted">{featured.excerpt}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-ink-muted">{featured.author}</span>
                    <Link
                      href={`/berita/${featured.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                    >
                      Baca Selengkapnya
                    </Link>
                  </div>
                </div>
              </div>
            </article>
            </Reveal>

            {rest.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-border bg-white">
                <ol className="divide-y divide-border">
                  {rest.map((item, index) => (
                    <li
                      key={item.id}
                      className="group relative p-5 transition-colors duration-200 hover:bg-surface-subtle sm:p-6"
                    >
                      <span aria-hidden="true" className="card-accent" />
                      <Reveal delay={(index % 3) * 100}>
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
                        <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-6">
                          <span
                            aria-hidden="true"
                            className="font-display text-2xl font-extrabold leading-none tabular-nums text-maroon/25 sm:text-3xl"
                          >
                            {String(index + 2).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 font-semibold text-maroon">
                                {item.category}
                              </span>
                              <span className="tabular-nums text-ink-muted">
                                {formatDeadlineDateID(item.published_at)}
                              </span>
                              <span className="text-ink-muted">oleh {item.author}</span>
                            </div>
                            <h3 className={`text-lg font-bold text-ink sm:text-xl ${CARD_TITLE_CLASS}`}>
                              <Link href={`/berita/${item.slug}`} className="text-inherit">
                                {item.title}
                              </Link>
                            </h3>
                            <p className="line-clamp-2 text-sm text-ink-muted">{item.excerpt}</p>
                            <Link
                              href={`/berita/${item.slug}`}
                              className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-maroon hover:text-maroon-dark"
                            >
                              Baca Artikel
                            </Link>
                          </div>
                        </div>
                        {item.cover_url && item.cover_url.trim().length > 0 ? (
                          <SmartImage
                            src={item.cover_url}
                            fallback="/images/workshop-uiux.jpg"
                            alt=""
                            wrapperClassName="order-first aspect-[16/10] w-full shrink-0 rounded-xl lg:order-none lg:w-64 xl:w-72"
                            sizes="(max-width: 1024px) 100vw, 288px"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="order-first flex aspect-[16/10] w-full shrink-0 items-center justify-center rounded-xl bg-maroon-tint lg:order-none lg:w-64 xl:w-72"
                          >
                            <span className="font-display text-sm font-extrabold tracking-widest text-maroon/40">
                              HIMSI
                            </span>
                          </div>
                        )}
                      </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}

        {/* Galeri dokumentasi eksternal */}
        {galleries.length > 0 && (
          <div className="space-y-6 rounded-2xl border border-border bg-surface-subtle p-6 sm:p-8">
            <Reveal>
            <div>
              <h2 className="text-ink">Galeri Dokumentasi Resmi</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Arsip foto resolusi penuh dan video kegiatan tersimpan di Google Drive dan YouTube
                resmi HIMSI UAJY.
              </p>
            </div>
            </Reveal>

            <div
              className={`grid grid-cols-1 gap-5 ${
                galleries.length === 1
                  ? 'max-w-md'
                  : galleries.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {galleries.map((album, index) => (
                <Reveal key={album.id} delay={(index % 3) * 100} className="h-full">
                <a
                  href={album.external_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-maroon/30"
                >
                  <span aria-hidden="true" className="card-accent" />
                  <div className="relative">
                    <SmartImage
                      src={album.cover_url}
                      fallback="/images/tarts-stage.jpg"
                      alt={album.title}
                      wrapperClassName="aspect-[16/10] w-full"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-maroon/5 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <h3 className={`truncate text-sm font-bold text-ink ${CARD_TITLE_CLASS}`}>
                        {album.title}
                      </h3>
                      <div className="mt-0.5 text-xs tabular-nums text-ink-muted">
                        {album.event_date ? `${formatDateID(album.event_date)}, ` : ''}
                        {album.photo_count}
                      </div>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maroon-tint text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-maroon group-hover:text-white motion-reduce:transition-none">
                      {album.platform === 'YouTube' ? (
                        <PlayCircle className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      ) : (
                        <FolderOpen className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-semibold text-maroon">
                    <span>Buka di {album.platform}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 transition-[transform,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="sr-only">(membuka tab baru)</span>
                  </div>
                </a>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </ScrollFadeSection>
    </div>
  );
}
