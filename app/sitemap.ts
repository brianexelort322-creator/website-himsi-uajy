import type { MetadataRoute } from 'next';
import { getEvents, getNews, getOpportunities } from '@/lib/queries/public';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

const STATIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
}[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/tentang', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/program-kerja', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/peluang', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/berita', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/akademik', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/kontak', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/merchandise', priority: 0.5, changeFrequency: 'monthly' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, news, opportunities] = await Promise.all([
    getEvents(),
    getNews(),
    getOpportunities(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === '/' ? '' : route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${SITE_URL}/program-kerja/${event.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const opportunityEntries: MetadataRoute.Sitemap = opportunities.map((item) => ({
    url: `${SITE_URL}/peluang/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const newsEntries: MetadataRoute.Sitemap = news.map((article) => ({
    url: `${SITE_URL}/berita/${article.slug}`,
    lastModified: article.published_at ? new Date(article.published_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticEntries, ...eventEntries, ...opportunityEntries, ...newsEntries];
}
