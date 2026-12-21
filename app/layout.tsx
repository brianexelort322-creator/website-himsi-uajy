import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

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
  title: {
    default: 'HIMSI UAJY | Himpunan Mahasiswa Sistem Informasi',
    template: '%s | HIMSI UAJY',
  },
  description:
    'Portal informasi resmi Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta periode 2026/2027: jadwal ujian, pengembangan lomba dan magang, program kerja, berita, dan kontak.',
  icons: { icon: '/favicon.png' },
};

export const viewport: Viewport = {
  themeColor: '#630000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-surface text-ink antialiased">{children}</body>
    </html>
  );
}
