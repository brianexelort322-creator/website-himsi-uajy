'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import {
  BookOpen,
  Briefcase,
  Home,
  LayoutGrid,
  Menu,
  Newspaper,
  X,
} from 'lucide-react';
import HimsiLogo from '@/components/ui/HimsiLogo';
import { SITE_DEFAULTS } from '@/lib/defaults';
import { cn } from '@/lib/utils/cn';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/program-kerja', label: 'Program Kerja' },
  { href: '/peluang', label: 'Pengembangan' },
  { href: '/akademik', label: 'Akademik' },
  { href: '/berita', label: 'Berita' },
  { href: '/kontak', label: 'Kontak' },
] as const;

const BOTTOM_TABS = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/peluang', label: 'Pengembangan', icon: Briefcase },
  { href: '/akademik', label: 'Akademik', icon: BookOpen },
  { href: '/berita', label: 'Berita', icon: Newspaper },
] as const;

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar({ logoUrl }: { logoUrl?: string | null }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chantToast, setChantToast] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const logoClicksRef = useRef(0);
  const logoResetTimer = useRef<number | null>(null);
  const chantTimer = useRef<number | null>(null);

  // Easter egg: 5 klik beruntun pada logo dalam 1,5 detik memunculkan chant resmi.
  const handleLogoClick = () => {
    logoClicksRef.current += 1;
    if (logoResetTimer.current) window.clearTimeout(logoResetTimer.current);
    logoResetTimer.current = window.setTimeout(() => {
      logoClicksRef.current = 0;
    }, 1500);
    if (logoClicksRef.current >= 5) {
      logoClicksRef.current = 0;
      if (logoResetTimer.current) window.clearTimeout(logoResetTimer.current);
      setChantToast(true);
      if (chantTimer.current) window.clearTimeout(chantTimer.current);
      chantTimer.current = window.setTimeout(() => setChantToast(false), 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (logoResetTimer.current) window.clearTimeout(logoResetTimer.current);
      if (chantTimer.current) window.clearTimeout(chantTimer.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        if (prev) return window.scrollY < 20 ? false : prev;
        return window.scrollY > 60 ? true : prev;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const panel = drawerRef.current;
    const FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null,
        )
      : [];
    (focusables[0] ?? panel)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen, lenis]);

  // Tutup drawer setiap kali halaman berubah.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40">
        <div
          className={cn(
            'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled ? 'translate-y-3' : 'translate-y-0',
          )}
        >
          <div
            className={cn(
              'mx-auto flex h-20 w-full items-center justify-between transition-[max-width,border-radius,padding,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
              scrolled
                ? 'max-w-[calc(100%_-_2rem)] gap-5 rounded-full border border-neutral-200/80 bg-white/95 px-5 shadow-lg shadow-black/5 lg:max-w-[820px] lg:gap-6 lg:px-6'
                : 'max-w-[1440px] gap-8 rounded-none border-b border-neutral-200/80 bg-white px-6 shadow-none lg:px-10',
            )}
          >
          {/* Kiri: logo HIMSI + nama lengkap organisasi */}
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Himpunan Mahasiswa Sistem Informasi Universitas Atma Jaya Yogyakarta, kembali ke beranda"
            className="group flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg py-1 pr-0 text-left sm:pr-2 transition-[scale,translate,transform] duration-[120ms] ease-out active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            {/* Wrapper logo: sheen sweep + micro tilt saat hover */}
            <span className="relative inline-flex shrink-0 overflow-hidden rounded-xl">
              <HimsiLogo
                src={logoUrl}
                className="h-11 w-11 object-contain transition-[transform,rotate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-[3deg] motion-reduce:transition-none motion-reduce:transform-none lg:h-12 lg:w-12"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-[160%] skew-x-[-20deg] bg-[linear-gradient(105deg,transparent_20%,rgba(255,255,255,0.55)_45%,rgba(247,207,26,0.4)_55%,transparent_80%)] transition-[transform,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[160%] motion-reduce:hidden"
              />
            </span>
            <span
              className={cn(
                'flex min-w-0 flex-col overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                scrolled
                  ? 'pointer-events-none ml-0 max-w-0 opacity-0'
                  : 'ml-3 max-w-[320px] opacity-100',
              )}
            >
              <span className="hidden whitespace-nowrap text-[15px] font-bold leading-tight tracking-tight text-maroon [@media(min-width:1024px)_and_(max-width:1279px)]:hidden! sm:inline lg:text-base">
                Himpunan Mahasiswa Sistem Informasi
              </span>
              <span className="inline whitespace-nowrap text-[15px] font-bold leading-tight tracking-tight text-maroon [@media(min-width:1024px)_and_(max-width:1279px)]:inline! sm:hidden lg:text-base">
                HIMSI UAJY
              </span>
              <span className="whitespace-nowrap text-xs font-medium leading-tight text-neutral-600 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-maroon-dark motion-reduce:transition-none lg:text-[13px]">
                Universitas Atma Jaya Yogyakarta
              </span>
            </span>
          </Link>

          {/* Kanan: 7 tautan desktop, rata kanan sejajar konten Hero */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group/nav relative inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-1.5 py-2 text-[15px] font-medium transition-colors duration-200 hover:text-maroon',
                    active ? 'text-maroon' : 'text-ink-muted',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-1 left-1.5 right-1.5 h-[2px] origin-left rounded-full bg-gold transition-[transform,scale] duration-[250ms] ease-out group-hover/nav:scale-x-100 group-focus-visible/nav:scale-x-100 motion-reduce:transition-none',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Kanan: menu ponsel (akses pengurus tidak dipajang di header publik) */}
          <div className="flex shrink-0 items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-white text-ink hover:bg-surface-subtle lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          </div>
        </div>
      </header>

      {/* Drawer ponsel */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            ref={drawerRef}
            tabIndex={-1}
            data-lenis-prevent
            className="ml-auto flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-maroon px-5 py-4 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <HimsiLogo variant="light" src={logoUrl} className="h-9 w-9" />
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">
                    Himpunan Mahasiswa Sistem Informasi
                  </div>
                  <div className="text-[11px] leading-tight text-white/85">
                    Universitas Atma Jaya Yogyakarta
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-maroon-dark"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigasi ponsel" className="flex-1 space-y-1 overflow-y-auto p-4">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-11 w-full items-center rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors',
                      active
                        ? 'border-l-4 border-maroon bg-maroon-tint text-maroon'
                        : 'text-ink hover:text-maroon',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Toast Easter egg chant resmi */}
      {chantToast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-24 left-4 right-4 z-[60] flex items-center justify-between gap-3 rounded-r-lg border-l-4 border-gold bg-maroon-dark px-4 py-3 text-white shadow-lg motion-reduce:animate-none sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm"
        >
          <span className="font-display text-sm font-bold">
            Red Warriors? Brave. Proud. HIMSI!
          </span>
          <button
            type="button"
            onClick={() => setChantToast(false)}
            aria-label="Tutup notifikasi"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white/85 transition-colors hover:text-gold motion-reduce:transition-none"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Bilah bawah ponsel */}
      <nav
        aria-label="Pintasan cepat ponsel"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="grid h-16 grid-cols-5">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = isActivePath(pathname, tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                  active ? 'text-maroon' : 'text-ink-muted',
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.75} aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-ink-muted"
          >
            <LayoutGrid className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </nav>
    </>
  );
}
