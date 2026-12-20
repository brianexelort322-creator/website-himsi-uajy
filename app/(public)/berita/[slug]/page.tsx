import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, FolderOpen } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { buttonClasses } from '@/components/ui/Button';
import { getNews, getNewsBySlug } from '@/lib/queries/public';
import { formatDeadlineDateID } from '@/lib/utils/format';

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
  return {
    title: article.title,
    description: article.excerpt || article.body.slice(0, 160),
  };
}

function isExternalUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https?:\/\//.test(url));
}

export default async function BeritaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [article, allNews] = await Promise.all([getNewsBySlug(slug), getNews()]);
  if (!article) notFound();

  const related = allNews.filter((item) => item.id !== article.id).slice(0, 2);
  const paragraphs = article.body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <div className="bg-surface">
      <div className="mx-auto max-w-[1280px] px-5 py-8 lg:px-8 lg:py-12">
        {/* Jejak halaman */}
        <nav aria-label="Jejak halaman" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="inline-flex min-h-11 items-center font-medium hover:text-maroon">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/berita" className="inline-flex min-h-11 items-center font-medium hover:text-maroon">
            Berita
          </Link>
          <span aria-hidden="true">/</span>
          <span className="max-w-xs truncate font-semibold text-ink">{article.title}</span>
        </nav>

        <article className="mx-auto max-w-[72ch] space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-maroon-tint px-2.5 py-1 font-semibold text-maroon">
                {article.category}
              </span>
              <span className="tabular-nums text-ink-muted">
                {formatDeadlineDateID(article.published_at)}
              </span>
            </div>
            <h1 className="text-ink">{article.title}</h1>
            <p className="text-sm font-medium text-ink-muted">Ditulis oleh {article.author}</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <SmartImage
              src={article.cover_url}
              fallback="/images/workshop-uiux.jpg"
              alt={article.title}
              wrapperClassName="aspect-video w-full"
              sizes="(max-width: 768px) 100vw, 720px"
              priority
            />
          </div>

          <div className="space-y-4 text-base leading-relaxed text-ink">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
            ) : (
              <p className="text-ink-muted">Isi berita belum tersedia.</p>
            )}
          </div>

          {isExternalUrl(article.album_url) && (
            <div className="pt-2">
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
            </div>
          )}

          <div className="pt-4">
            <Link href="/berita" className={buttonClasses('outline', 'md')}>
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Kembali ke Daftar Berita
            </Link>
          </div>
        </article>

        {related.length > 0 && (
          <div className="mx-auto mt-12 max-w-[72ch] space-y-4 border-t border-border pt-8">
            <h2 className="text-xl font-bold text-ink">Artikel Terkait</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  className="space-y-1.5 rounded-2xl border border-border bg-surface-subtle p-4 transition-colors hover:border-maroon/40"
                >
                  <span className="text-xs font-semibold text-maroon">{item.category}</span>
                  <h3 className="line-clamp-2 text-sm font-bold text-ink">{item.title}</h3>
                  <div className="text-xs tabular-nums text-ink-muted">
                    {formatDeadlineDateID(item.published_at)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
