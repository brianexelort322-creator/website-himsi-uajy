import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import {
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from '@/lib/site';
import './globals.css';
import ScrollToTop from '@/components/ScrollToTop';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://himsiuajy.vercel.app'),
  applicationName: SITE_NAME,
  title: {
    default: SITE_TITLE,
    template: '%s — HIMSI UAJY',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'HIMSI UAJY',
    'Himpunan Mahasiswa Sistem Informasi',
    'Universitas Atma Jaya Yogyakarta',
    'Sistem Informasi UAJY',
    'Kabinet Red Warriors 2026/2027',
    'HIMSI',
    'UAJY',
  ],
  icons: { icon: '/favicon.png' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,
    url: 'https://himsiuajy.vercel.app',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: OG_IMAGE_ALT,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "XIIOU032-GVO2pLJLbqdoRhA9VMHO_WS8KtBT9oBVVo",
  },
};

export const viewport: Viewport = {
  themeColor: '#6B0F1A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-surface text-ink antialiased">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
