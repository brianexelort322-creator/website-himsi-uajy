import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  FolderOpen,
  PlayCircle,
} from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';
import SmartImage from '@/components/SmartImage';
import { EmptyState } from '@/components/ui/States';
import { getGalleries, getNews } from '@/lib/queries/public';
import { formatDateID, formatDeadlineDateID } from '@/lib/utils/format';
import { CARD_ARROW_CLASS, CARD_TITLE_CLASS } from '@/lib/utils/motion';

export const revalidate = 300;

export const metadata = { title: 'Berita' };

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

      <section className="mx-auto max-w-[1280px] space-y-12 px-5 py-10 lg:px-8">
        {!featured ? (
          <EmptyState
            title="Belum ada berita"
            description="Pengurus HIMSI UAJY belum menayangkan berita atau rilis pers. Silakan kembali lagi nanti."
          />
        ) : (
          <>
            <article className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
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
                      <ArrowRight
                        className={`h-4 w-4 ${CARD_ARROW_CLASS}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {rest.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  rest.length === 1
                    ? 'max-w-md'
                    : rest.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {rest.map((item) => (
                  <article
                    key={item.id}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-colors duration-200 hover:border-maroon/40"
                  >
                    <span aria-hidden="true" className="card-accent" />
                    <Link href={`/berita/${item.slug}`} tabIndex={-1} aria-hidden="true">
                      <SmartImage
                        src={item.cover_url}
                        fallback="/images/workshop-uiux.jpg"
                        alt=""
                        wrapperClassName="aspect-video w-full"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 font-semibold text-maroon">
                            {item.category}
                          </span>
                          <span className="tabular-nums text-ink-muted">
                            {formatDeadlineDateID(item.published_at)}
                          </span>
                        </div>
                        <h3 className={`line-clamp-2 text-lg font-bold text-ink ${CARD_TITLE_CLASS}`}>
                          <Link href={`/berita/${item.slug}`} className="text-inherit">
                            {item.title}
                          </Link>
                        </h3>
                        <p className="line-clamp-2 text-sm text-ink-muted">{item.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between border-t border-border pt-2">
                        <span className="text-xs text-ink-muted">{item.author}</span>
                        <Link
                          href={`/berita/${item.slug}`}
                          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
                        >
                          Baca Artikel
                          <ArrowRight
                            className={`h-4 w-4 ${CARD_ARROW_CLASS}`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {/* Galeri dokumentasi eksternal */}
        {galleries.length > 0 && (
          <div className="space-y-6 rounded-2xl border border-border bg-surface-subtle p-6 sm:p-8">
            <div>
              <h2 className="text-ink">Galeri Dokumentasi Resmi</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Arsip foto resolusi penuh dan video kegiatan tersimpan di Google Drive dan YouTube
                resmi HIMSI UAJY.
              </p>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                galleries.length === 1
                  ? 'max-w-md'
                  : galleries.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {galleries.map((album) => (
                <a
                  key={album.id}
                  href={album.external_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-maroon/30"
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
                        {album.event_date ? `${formatDateID(album.event_date)} — ` : ''}
                        {album.photo_count}
                      </div>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5EBEB] text-maroon transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-maroon group-hover:text-white motion-reduce:transition-none">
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
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
