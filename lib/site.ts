import type { Metadata } from 'next';

/** URL situs untuk metadata, sitemap, dan robots. Atur lewat NEXT_PUBLIC_SITE_URL di Vercel. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://himsiuajy.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'HIMSI UAJY';

export const SITE_TITLE = 'HIMSI UAJY | Himpunan Mahasiswa Sistem Informasi';

export const SITE_DESCRIPTION =
  'HIMSI UAJY adalah Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta, Kabinet Red Warriors 2026/2027. Info akademik, program kerja, berita, dan pengembangan mahasiswa.';

export const OG_IMAGE_PATH = '/og-image-v2.png';
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'HIMSI UAJY';

type PageMetadataInput = {
  title: string;
  description: string;
  path: `/${string}` | '/';
  /** URL gambar dari konten (mis. cover berita). Kosongkan untuk memakai gambar OG bawaan. */
  image?: string | null;
  imageAlt?: string;
  type?: 'website' | 'article';
};

function isUsableImage(value: string | null | undefined): value is string {
  if (!value) return false;
  return /^https?:\/\//.test(value) || value.startsWith('/');
}

/** Susun metadata halaman publik lengkap dengan Open Graph dan Twitter Card. */
export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
}: PageMetadataInput): Metadata {
  const images = isUsableImage(image)
    ? [{ url: image, alt: imageAlt ?? title }]
    : [
        {
          url: OG_IMAGE_URL,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: imageAlt ?? OG_IMAGE_ALT,
        },
      ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'id_ID',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((item) => item.url),
    },
  };
}
