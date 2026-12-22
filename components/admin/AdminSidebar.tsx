'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  Calendar,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Newspaper,
  Settings,
  ShoppingBag,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import HimsiLogo from '@/components/ui/HimsiLogo';
import { MODULE_LABEL, moduleHref } from '@/lib/admin-nav';
import { ROLE_LABEL, ROLE_MODULES, type AdminModule, type AdminRole } from '@/lib/roles';
import { cn } from '@/lib/utils/cn';

const MODULE_ICON: Record<AdminModule, LucideIcon> = {
  ringkasan: LayoutDashboard,
  pengumuman: Megaphone,
  peluang: Briefcase,
  'program-kerja': Calendar,
  berita: Newspaper,
  pengurus: Users,
  merchandise: ShoppingBag,
  'jadwal-ujian': BookOpen,
  pengaturan: Settings,
};

interface AdminSidebarProps {
  role: AdminRole;
  fullName: string;
  signOut: () => Promise<void>;
}

export default function AdminSidebar({ role, fullName, signOut }: AdminSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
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
        setOpen(false);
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
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const modules = ROLE_MODULES[role];

  const nav = (
    <nav aria-label="Menu panel admin" className="flex-1 space-y-1 overflow-y-auto p-3">
      {modules.map((mod) => {
        const Icon = MODULE_ICON[mod];
        const href = moduleHref(mod);
        const active = href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={mod}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative flex min-h-11 items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors',
              active ? 'bg-maroon-dark text-white' : 'text-white hover:bg-maroon-dark',
            )}
          >
            {active && (
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-gold"
              />
            )}
            <Icon
              className={cn('h-4 w-4 shrink-0', active && 'text-gold')}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{MODULE_LABEL[mod]}</span>
          </Link>
        );
      })}
    </nav>
  );

  const brand = (
    <div className="border-b border-white/15 px-5 py-4">
      <div className="flex items-center gap-2.5">
        <HimsiLogo variant="light" className="h-9 w-9 shrink-0" />
        <div className="min-w-0">
          <div className="text-sm font-bold leading-tight text-white">Panel Admin HIMSI</div>
          <div className="mt-0.5 truncate text-xs text-white/85">{ROLE_LABEL[role]}</div>
        </div>
      </div>
    </div>
  );

  const footer = (
    <div className="border-t border-white/15 p-3">
      <div className="px-2 pb-2">
        <div className="truncate text-sm font-semibold text-white">{fullName}</div>
        <div className="text-xs text-white/85">{ROLE_LABEL[role]}</div>
      </div>
      <form action={signOut}>
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
        >
          <LogOut className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Keluar
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Bilah atas ponsel */}
      <div className="sticky top-0 z-40 flex h-14 w-full shrink-0 items-center justify-between border-b border-border bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <HimsiLogo className="h-8 w-8" />
          <span className="text-sm font-bold text-maroon">Panel Admin HIMSI</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu admin"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-ink hover:bg-surface-subtle"
        >
          <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-maroon lg:flex">
        {brand}
        {nav}
        {footer}
      </aside>

      {/* Drawer ponsel */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu admin"
          onClick={() => setOpen(false)}
        >
          <aside
            ref={drawerRef}
            tabIndex={-1}
            className="mr-auto flex h-full w-72 max-w-[85vw] flex-col bg-maroon shadow-2xl outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 pr-2">
              <div className="flex-1">{brand}</div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu admin"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white hover:bg-maroon-dark"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            {nav}
            {footer}
          </aside>
        </div>
      )}
    </>
  );
}
