/** Tipe baris tabel Supabase yang dipakai halaman publik. */

export type OpportunityType = 'lomba' | 'magang' | 'open_recruitment';
export type EventCategory = 'Kompetisi' | 'Akademik' | 'Pengabdian' | 'Internal';
export type NewsCategory = 'Kegiatan' | 'Prestasi' | 'Akademik' | 'Rilis Pers';
export type GalleryPlatform = 'Google Drive' | 'YouTube';
export type DivisionKey = 'PH' | 'PSDM' | 'SOSHUM' | 'KOMINFO' | 'USDA';
export type ExamType = 'UTS' | 'UAS';
export type ExamDay = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';

export interface SiteSettings {
  period_label: string;
  cabinet_name: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  banner_url: string | null;
  about_description: string;
  vision_text: string;
  mission_items: string[];
  philosophy_text: string;
  instagram_handle: string;
  instagram_url: string;
  youtube_channel: string;
  youtube_url: string;
  short_link_label: string;
  short_link_url: string;
  address: string;
  maps_url: string;
  maps_embed_url: string;
  aspirasi_form_url: string;
  submit_opportunity_form_url: string;
  partnership_email: string;
  partnership_text: string;
  official_email: string;
  whatsapp_number: string;
  whatsapp_url: string;
  service_hours: string;
  facebook_handle: string;
  facebook_url: string;
  show_oprec_banner: boolean;
  oprec_title: string;
  oprec_description: string;
  oprec_deadline: string | null;
  oprec_cta_label: string;
  oprec_cta_url: string;
}

export interface DivisionContact {
  division: DivisionKey;
  full_name: string;
  email: string;
  whatsapp: string;
  whatsapp_url: string;
  sort_order: number;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: string;
  action_label: string | null;
  action_url: string | null;
  pinned: boolean;
  is_published: boolean;
  published_at: string;
}

export interface Opportunity {
  id: string;
  slug: string;
  title: string;
  type: OpportunityType;
  organizer: string;
  summary: string;
  description: string;
  deadline: string;
  is_upcoming: boolean;
  location: string;
  fee: string;
  benefits: string[];
  registration_url: string;
  poster_url: string | null;
  pinned: boolean;
  is_published: boolean;
}

export interface EventBranch {
  id: string;
  event_id: string;
  name: string;
  audience: string;
  fee: string;
  prize: string;
  summary: string;
  sort_order: number;
}

export interface EventTimelineStep {
  id: string;
  event_id: string;
  step_label: string;
  title: string;
  date_range: string;
  description: string;
  sort_order: number;
}

export interface EventFaq {
  id: string;
  event_id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: EventCategory;
  summary: string;
  description: string;
  start_date: string;
  end_date: string | null;
  date_label: string;
  location: string;
  audience: string;
  poster_url: string | null;
  guidebook_url: string | null;
  registration_url: string | null;
  album_url: string | null;
  note: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export interface EventDetail extends EventItem {
  branches: EventBranch[];
  timeline: EventTimelineStep[];
  faqs: EventFaq[];
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  body: string;
  cover_url: string | null;
  album_url: string | null;
  author: string;
  is_published: boolean;
  is_featured?: boolean;
  published_at: string;
}

export interface Gallery {
  id: string;
  title: string;
  description: string;
  platform: GalleryPlatform;
  external_url: string;
  cover_url: string | null;
  event_date: string | null;
  photo_count: string;
  is_published: boolean;
  sort_order: number;
}

export interface Member {
  id: string;
  name: string;
  position: string;
  division: DivisionKey;
  batch: string;
  photo_url: string | null;
  /** Foto non-formal opsional (kolom nullable photo_nonformal_url). */
  photo_nonformal_url?: string | null;
  instagram_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: string[];
  size_guide: string;
  po_open: boolean;
  po_coming_soon: boolean;
  order_url: string;
  image_url: string | null;
  is_published: boolean;
  sort_order: number;
}

export interface ExamSchedule {
  id: string;
  exam_type: ExamType;
  course_code: string;
  course_name: string;
  class_name: string;
  day: ExamDay;
  exam_date: string;
  start_time: string;
  end_time: string;
  room: string;
  npm_start: number;
  npm_end: number;
  lecturer: string;
  semester: string;
  is_published: boolean;
}

export interface ImportantLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  sort_order: number;
  is_published: boolean;
}
