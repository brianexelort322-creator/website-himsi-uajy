import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, FolderOpen } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import NewsReadingProgress from '@/components/public/NewsReadingProgress';
import Reveal from '@/components/public/Reveal';
import NewsBody from '@/components/public/NewsBody';
import ShareArticleButton from '@/components/public/ShareArticleButton';
import { buttonClasses } from '@/components/ui/Button';
import { getNews, getNewsBySlug } from '@/lib/queries/public';
import { formatDeadlineDateID } from '@/lib/utils/format';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;
export const dynamicParams = true;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: 'Berita Tidak Ditemukan' };
  return createPageMetadata({
    title: article.title,
    description: article.excerpt || article.body.slice(0, 160),
    path: `/berita/${article.slug}`,
    image: article.cover_url,
    imageAlt: article.title,
    type: 'article',
  });
}

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function BeritaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [article, allNews] = await Promise.all([getNewsBySlug(slug), getNews()]);
  if (!article) notFound();

  const others = allNews
    .filter((item) => item.id !== article.id)
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
  const otherNews = others.slice(0, 3);

  const infoRows: { label: string; value: string }[] = [
    { label: 'Kategori', value: article.category },
    { label: 'Tanggal', value: formatDeadlineDateID(article.published_at) },
    { label: 'Penulis', value: article.author || 'HIMSI UAJY' },
  ];

  return (
    <div className="bg-surface">
      <NewsReadingProgress targetId="article-body" />
      <header className="relative isolate overflow-hidden bg-maroon-dark pb-10 text-white">
        <div className="relative mx-auto max-w-7xl px-6 pt-8 lg:px-12">
          <nav aria-label="Jejak halaman" className="flex flex-wrap items-center gap-2 text-xs text-white/70">
            <Link href="/" className="inline-flex min-h-11 items-center font-medium hover:text-gold">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/berita" className="inline-flex min-h-11 items-center font-medium hover:text-gold">
              Berita
            </Link>
            <span aria-hidden="true">/</span>
            <span className="max-w-xs truncate font-semibold text-white">{article.title}</span>
          </nav>

          <div className="mt-4 max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-gold px-2.5 py-1 font-bold text-status-urgent-ink">
                {article.category}
              </span>
              <span className="tabular-nums text-white/75">
                {formatDeadlineDateID(article.published_at)}
              </span>
            </div>
            <h1 className="text-white">{article.title}</h1>
            <p className="text-sm font-medium text-white/80">Ditulis oleh {article.author}</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-gold" />
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 lg:px-12 lg:py-12">
        <article id="article-body" className="min-w-0 space-y-6">
          <SmartImage
            src={article.cover_url}
            fallback="/images/workshop-uiux.jpg"
            alt={article.title}
            wrapperClassName="aspect-[16/9] w-full overflow-hidden rounded-2xl"
            sizes="(max-width: 1024px) 100vw, 820px"
            priority
          />

          <Reveal>
            <NewsBody body={article.body} />
          </Reveal>

          {isExternalUrl(article.album_url) && (
            <Reveal delay={100} className="pt-2">
              <a
                href={article.album_url!}
                target="_blank"
                rel="noreferrer"
                className={buttonClasses('outline', 'lg')}
              >
                <FolderOpen className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                Lihat Album Dokumentasi
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span className="sr-only">(membuka tab baru)</span>
              </a>
            </Reveal>
          )}

          <Reveal delay={100} className="pt-4">
            <Link href="/berita" className={buttonClasses('outline', 'md')}>
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Kembali ke Daftar Berita
            </Link>
          </Reveal>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="text-base font-bold text-ink">Info Artikel</h2>
            <dl className="mt-3 space-y-3 border-b border-border pb-4 text-sm">
              {infoRows.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-4">
                  <dt className="text-ink-muted">{row.label}</dt>
                  <dd className="text-right font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-4">
              <ShareArticleButton />
            </div>
          </div>

          {otherNews.length > 0 && (
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-bold text-ink">Berita Lainnya</h2>
              <ul className="mt-3 divide-y divide-border">
                {otherNews.map((item) => (
                  <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/berita/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      <SmartImage
                        src={item.cover_url}
                        fallback="/images/workshop-uiux.jpg"
                        alt=""
                        wrapperClassName="aspect-[16/10] w-20 shrink-0 rounded-lg"
                        sizes="80px"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-maroon">{item.category}</span>
                        <h3
                          className={`line-clamp-2 text-sm font-bold text-ink transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:translate3d(0,0,0)] group-hover:[transform:translate3d(4px,0,0)] group-hover:text-maroon motion-reduce:transition-none motion-reduce:transform-none motion-reduce:group-hover:[transform:none]`}
                        >
                          {item.title}
                        </h3>
                        <div className="mt-1 text-xs tabular-nums text-ink-muted">
                          {formatDeadlineDateID(item.published_at)}
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/berita"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark"
              >
                Lihat semua berita
                <ArrowLeft className="h-4 w-4 rotate-180" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
