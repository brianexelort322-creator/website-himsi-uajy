import 'server-only';
import { unstable_cache } from 'next/cache';
import type { SupabaseClient } from '@supabase/supabase-js';
import { CACHE_TAGS } from '@/lib/cache';
import { createPublicClient } from '@/lib/supabase/public';
import * as fallback from '@/lib/fallback-data';
import type {
  Announcement,
  DivisionContact,
  EventBranch,
  EventDetail,
  EventFaq,
  EventItem,
  EventTimelineStep,
  ExamSchedule,
  Gallery,
  ImportantLink,
  Member,
  MerchandiseItem,
  NewsItem,
  Opportunity,
  SiteSettings,
} from '@/lib/types';

/** Revalidasi berkala ISR (detik) bila admin belum memicu revalidateTag. */
const REVALIDATE_SECONDS = 300;

/**
 * Jalankan query Supabase untuk halaman publik.
 * - Supabase belum dikonfigurasi -> data contoh lokal (preview/build).
 * - Supabase error -> nilai cadangan kedua (umumnya kosong) + log server.
 */
async function runPublicQuery<T>(
  label: string,
  fn: (sb: SupabaseClient) => Promise<T>,
  demoValue: T,
  errorValue: T = demoValue,
): Promise<T> {
  const sb = createPublicClient();
  if (!sb) return demoValue;
  try {
    return await fn(sb);
  } catch (error) {
    console.error(`[public-query:${label}]`, error);
    return errorValue;
  }
}

function normalizeOpportunity(row: Record<string, unknown>): Opportunity {
  const benefits = Array.isArray(row.benefits)
    ? row.benefits.filter((item): item is string => typeof item === 'string')
    : [];
  return { ...(row as unknown as Opportunity), benefits };
}

function normalizeCached<T>(value: T): T {
  return value;
}

// ---------------------------------------------------------------------
// Site settings & contacts
// ---------------------------------------------------------------------
const getCachedSiteSettings = unstable_cache(
  async () =>
    runPublicQuery(
      'site_settings',
      async (sb) => {
        const { data, error } = await sb
          .from('site_settings')
          .select('*')
          .eq('id', 1)
          .maybeSingle();
        if (error) throw error;
        if (!data) return fallback.FALLBACK_SETTINGS;
        const merged = { ...fallback.FALLBACK_SETTINGS, ...(data as Partial<SiteSettings>) };
        return {
          ...merged,
          mission_items: Array.isArray(merged.mission_items)
            ? merged.mission_items
            : fallback.FALLBACK_SETTINGS.mission_items,
        };
      },
      fallback.FALLBACK_SETTINGS,
    ),
  ['public-site-settings'],
  { tags: [CACHE_TAGS.settings], revalidate: REVALIDATE_SECONDS },
);

export function getSiteSettings(): Promise<SiteSettings> {
  return normalizeCached(getCachedSiteSettings());
}

const getCachedDivisionContacts = unstable_cache(
  async () =>
    runPublicQuery(
      'division_contacts',
      async (sb) => {
        const { data, error } = await sb
          .from('division_contacts')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return (data ?? []) as DivisionContact[];
      },
      fallback.FALLBACK_CONTACTS,
      [],
    ),
  ['public-division-contacts'],
  { tags: [CACHE_TAGS.contacts], revalidate: REVALIDATE_SECONDS },
);

export function getDivisionContacts(): Promise<DivisionContact[]> {
  return getCachedDivisionContacts();
}

// ---------------------------------------------------------------------
// Announcements
// ---------------------------------------------------------------------
const getCachedAnnouncements = unstable_cache(
  async () =>
    runPublicQuery(
      'announcements',
      async (sb) => {
        const { data, error } = await sb
          .from('announcements')
          .select('*')
          .eq('is_published', true)
          .order('pinned', { ascending: false })
          .order('published_at', { ascending: false });
        if (error) throw error;
        return (data ?? []) as Announcement[];
      },
      fallback.FALLBACK_ANNOUNCEMENTS,
      [],
    ),
  ['public-announcements'],
  { tags: [CACHE_TAGS.announcements], revalidate: REVALIDATE_SECONDS },
);

export function getAnnouncements(): Promise<Announcement[]> {
  return getCachedAnnouncements();
}

// ---------------------------------------------------------------------
// Opportunities
// ---------------------------------------------------------------------
const getCachedOpportunities = unstable_cache(
  async () =>
    runPublicQuery(
      'opportunities',
      async (sb) => {
        const { data, error } = await sb
          .from('opportunities')
          .select('*')
          .eq('is_published', true)
          .order('deadline', { ascending: true });
        if (error) throw error;
        return (data ?? []).map((row) => normalizeOpportunity(row as Record<string, unknown>));
      },
      fallback.FALLBACK_OPPORTUNITIES,
      [],
    ),
  ['public-opportunities'],
  { tags: [CACHE_TAGS.opportunities], revalidate: REVALIDATE_SECONDS },
);

export function getOpportunities(): Promise<Opportunity[]> {
  return getCachedOpportunities();
}

const getCachedOpportunityBySlug = unstable_cache(
  async (slug: string) =>
    runPublicQuery(
      `opportunity:${slug}`,
      async (sb) => {
        const { data, error } = await sb
          .from('opportunities')
          .select('*')
          .eq('slug', slug)
          .eq('is_published', true)
          .maybeSingle();
        if (error) throw error;
        if (!data) return null;
        return normalizeOpportunity(data as Record<string, unknown>);
      },
      fallback.FALLBACK_OPPORTUNITIES.find((item) => item.slug === slug) ?? null,
      null,
    ),
  ['public-opportunity-by-slug'],
  { tags: [CACHE_TAGS.opportunities], revalidate: REVALIDATE_SECONDS },
);

export function getOpportunityBySlug(slug: string): Promise<Opportunity | null> {
  return getCachedOpportunityBySlug(slug);
}

// ---------------------------------------------------------------------
// Events (program kerja) + children
// ---------------------------------------------------------------------
const getCachedEvents = unstable_cache(
  async () =>
    runPublicQuery(
      'events',
      async (sb) => {
        const { data, error } = await sb
          .from('events')
          .select('*')
          .eq('is_published', true)
          .order('is_featured', { ascending: false })
          .order('sort_order', { ascending: true })
          .order('start_date', { ascending: true });
        if (error) throw error;
        return (data ?? []) as EventItem[];
      },
      fallback.FALLBACK_EVENTS,
      [],
    ),
  ['public-events'],
  { tags: [CACHE_TAGS.events], revalidate: REVALIDATE_SECONDS },
);

export function getEvents(): Promise<EventItem[]> {
  return getCachedEvents();
}

const getCachedEventBySlug = unstable_cache(
  async (slug: string) =>
    runPublicQuery(
      `event:${slug}`,
      async (sb) => {
        const { data: event, error } = await sb
          .from('events')
          .select('*')
          .eq('slug', slug)
          .eq('is_published', true)
          .maybeSingle();
        if (error) throw error;
        if (!event) return null;

        const eventRow = event as EventItem;
        const [branchesRes, timelineRes, faqsRes] = await Promise.all([
          sb
            .from('event_branches')
            .select('*')
            .eq('event_id', eventRow.id)
            .order('sort_order', { ascending: true }),
          sb
            .from('event_timeline')
            .select('*')
            .eq('event_id', eventRow.id)
            .order('sort_order', { ascending: true }),
          sb
            .from('event_faqs')
            .select('*')
            .eq('event_id', eventRow.id)
            .order('sort_order', { ascending: true }),
        ]);
        if (branchesRes.error) throw branchesRes.error;
        if (timelineRes.error) throw timelineRes.error;
        if (faqsRes.error) throw faqsRes.error;

        const detail: EventDetail = {
          ...eventRow,
          branches: (branchesRes.data ?? []) as EventBranch[],
          timeline: (timelineRes.data ?? []) as EventTimelineStep[],
          faqs: (faqsRes.data ?? []) as EventFaq[],
        };
        return detail;
      },
      fallback.FALLBACK_EVENT_DETAILS.find((item) => item.slug === slug) ??
        (() => {
          const base = fallback.FALLBACK_EVENTS.find((item) => item.slug === slug);
          return base ? { ...base, branches: [], timeline: [], faqs: [] } : null;
        })(),
      null,
    ),
  ['public-event-by-slug'],
  { tags: [CACHE_TAGS.events], revalidate: REVALIDATE_SECONDS },
);

export function getEventBySlug(slug: string): Promise<EventDetail | null> {
  return getCachedEventBySlug(slug);
}

// ---------------------------------------------------------------------
// News & galleries
// ---------------------------------------------------------------------
const getCachedNews = unstable_cache(
  async () =>
    runPublicQuery(
      'news',
      async (sb) => {
        const { data, error } = await sb
          .from('news')
          .select('*')
          .eq('is_published', true)
          .order('published_at', { ascending: false });
        if (error) throw error;
        return (data ?? []) as NewsItem[];
      },
      fallback.FALLBACK_NEWS,
      [],
    ),
  ['public-news'],
  { tags: [CACHE_TAGS.news], revalidate: REVALIDATE_SECONDS },
);

export function getNews(): Promise<NewsItem[]> {
  return getCachedNews();
}

const getCachedNewsBySlug = unstable_cache(
  async (slug: string) =>
    runPublicQuery(
      `news:${slug}`,
      async (sb) => {
        const { data, error } = await sb
          .from('news')
          .select('*')
          .eq('slug', slug)
          .eq('is_published', true)
          .maybeSingle();
        if (error) throw error;
        return (data as NewsItem | null) ?? null;
      },
      fallback.FALLBACK_NEWS.find((item) => item.slug === slug) ?? null,
      null,
    ),
  ['public-news-by-slug'],
  { tags: [CACHE_TAGS.news], revalidate: REVALIDATE_SECONDS },
);

export function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  return getCachedNewsBySlug(slug);
}

const getCachedGalleries = unstable_cache(
  async () =>
    runPublicQuery(
      'galleries',
      async (sb) => {
        const { data, error } = await sb
          .from('galleries')
          .select('*')
          .eq('is_published', true)
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return (data ?? []) as Gallery[];
      },
      fallback.FALLBACK_GALLERIES,
      [],
    ),
  ['public-galleries'],
  { tags: [CACHE_TAGS.galleries], revalidate: REVALIDATE_SECONDS },
);

export function getGalleries(): Promise<Gallery[]> {
  return getCachedGalleries();
}

// ---------------------------------------------------------------------
// Members
// ---------------------------------------------------------------------
const getCachedMembers = unstable_cache(
  async () =>
    runPublicQuery(
      'members',
      async (sb) => {
        const { data, error } = await sb
          .from('members')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return (data ?? []) as Member[];
      },
      fallback.FALLBACK_MEMBERS,
      [],
    ),
  ['public-members'],
  { tags: [CACHE_TAGS.members], revalidate: REVALIDATE_SECONDS },
);

export function getMembers(): Promise<Member[]> {
  return getCachedMembers();
}

// ---------------------------------------------------------------------
// Merchandise
// ---------------------------------------------------------------------
const getCachedMerchandise = unstable_cache(
  async () =>
    runPublicQuery(
      'merchandise',
      async (sb) => {
        const { data, error } = await sb
          .from('merchandise')
          .select('*')
          .eq('is_published', true)
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return (data ?? []).map((row) => {
          const sizes = Array.isArray(row.sizes)
            ? row.sizes.filter((item: unknown): item is string => typeof item === 'string')
            : [];
          return { ...(row as unknown as MerchandiseItem), sizes };
        });
      },
      fallback.FALLBACK_MERCHANDISE,
      [],
    ),
  ['public-merchandise'],
  { tags: [CACHE_TAGS.merchandise], revalidate: REVALIDATE_SECONDS },
);

export function getMerchandise(): Promise<MerchandiseItem[]> {
  return getCachedMerchandise();
}

// ---------------------------------------------------------------------
// Exam schedules & important links
// ---------------------------------------------------------------------
const getCachedExamSchedules = unstable_cache(
  async () =>
    runPublicQuery(
      'exam_schedules',
      async (sb) => {
        const { data, error } = await sb
          .from('exam_schedules')
          .select('*')
          .eq('is_published', true)
          .order('exam_date', { ascending: true })
          .order('start_time', { ascending: true });
        if (error) throw error;
        return (data ?? []) as ExamSchedule[];
      },
      fallback.FALLBACK_EXAMS,
      [],
    ),
  ['public-exam-schedules'],
  { tags: [CACHE_TAGS.exams], revalidate: REVALIDATE_SECONDS },
);

export function getExamSchedules(): Promise<ExamSchedule[]> {
  return getCachedExamSchedules();
}

const getCachedImportantLinks = unstable_cache(
  async () =>
    runPublicQuery(
      'important_links',
      async (sb) => {
        const { data, error } = await sb
          .from('important_links')
          .select('*')
          .eq('is_published', true)
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return (data ?? []) as ImportantLink[];
      },
      fallback.FALLBACK_LINKS,
      [],
    ),
  ['public-important-links'],
  { tags: [CACHE_TAGS.links], revalidate: REVALIDATE_SECONDS },
);

export function getImportantLinks(): Promise<ImportantLink[]> {
  return getCachedImportantLinks();
}
