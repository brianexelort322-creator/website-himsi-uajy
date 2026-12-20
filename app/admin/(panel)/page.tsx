import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  ExternalLink,
  Megaphone,
  Newspaper,
  Settings,
  ShoppingBag,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { requirePageAccess } from '@/lib/admin/guard';
import { MODULE_LABEL, moduleHref } from '@/lib/admin-nav';
import { ROLE_LABEL, ROLE_MODULES, type AdminModule } from '@/lib/roles';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createClient } from '@/lib/supabase/server';

const MODULE_ICON: Record<AdminModule, LucideIcon> = {
  ringkasan: Megaphone,
  pengumuman: Megaphone,
  peluang: Briefcase,
  'program-kerja': Calendar,
  berita: Newspaper,
  pengurus: Users,
  merchandise: ShoppingBag,
  'jadwal-ujian': BookOpen,
  pengaturan: Settings,
};

const MODULE_TABLE: Partial<Record<AdminModule, string>> = {
  pengumuman: 'announcements',
  peluang: 'opportunities',
  'program-kerja': 'events',
  berita: 'news',
  pengurus: 'members',
  merchandise: 'merchandise',
  'jadwal-ujian': 'exam_schedules',
};

const MODULE_DESCRIPTION: Partial<Record<AdminModule, string>> = {
  pengumuman: 'Pengumuman beranda',
  peluang: 'Lomba, magang, open recruitment',
  'program-kerja': 'Program kerja & detail acara',
  berita: 'Berita dan album galeri',
  pengurus: 'Daftar pengurus per divisi',
  merchandise: 'Katalog & status PO',
  'jadwal-ujian': 'Jadwal UTS/UAS & tautan penting',
  pengaturan: 'Identitas situs, kontak, OPREC',
};

const COUNT_LABEL: Partial<Record<AdminModule, string>> = {
  pengumuman: 'pengumuman',
  peluang: 'peluang',
  'program-kerja': 'program kerja',
  berita: 'berita',
  pengurus: 'pengurus',
  merchandise: 'produk',
  'jadwal-ujian': 'jadwal ujian',
};

export default async function Page() {
  const profile = await requirePageAccess('ringkasan');
  const modules = ROLE_MODULES[profile.role].filter((mod) => mod !== 'ringkasan');
  const countModules = modules.filter((mod) => MODULE_TABLE[mod]);

  const counts: Partial<Record<AdminModule, number | null>> = {};
  if (isSupabaseConfigured()) {
    const sb = await createClient();
    const results = await Promise.all(
      countModules.map(async (mod) => {
        const table = MODULE_TABLE[mod];
        if (!table) return [mod, null] as const;
        const { count, error } = await sb
          .from(table)
          .select('id', { count: 'exact', head: true });
        if (error) console.error('[admin-summary]', table, error);
        return [mod, error ? null : (count ?? 0)] as const;
      }),
    );
    for (const [mod, count] of results) counts[mod] = count;
  }

  const anyFailed = countModules.some((mod) => counts[mod] === null || counts[mod] === undefined);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Ringkasan</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Halo, <span className="font-semibold text-ink">{profile.fullName}</span> · {ROLE_LABEL[profile.role]}.
            Pilih modul untuk mulai mengelola konten.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-maroon bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors hover:bg-maroon-tint"
        >
          <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Lihat Situs Publik
        </Link>
      </div>

      {!isSupabaseConfigured() && (
        <div role="alert" className="rounded-2xl border border-status-urgent bg-white px-4 py-4 text-sm text-ink">
          <p className="font-semibold">Supabase belum dikonfigurasi</p>
          <p className="mt-1 text-ink-muted">
            Isi variabel lingkungan Supabase di <code className="rounded bg-surface-subtle px-1 py-0.5 text-xs">.env.local</code>{' '}
            lalu mulai ulang server agar data dan aksi admin berfungsi.
          </p>
        </div>
      )}
      {isSupabaseConfigured() && anyFailed && (
        <div role="alert" className="rounded-2xl border border-[#991B1B] bg-[#FEE2E2] px-4 py-3 text-sm font-medium text-[#991B1B]">
          Sebagian statistik gagal dimuat. Periksa koneksi Supabase dan kebijakan akses (RLS).
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map((mod) => {
          const Icon = MODULE_ICON[mod];
          const count = counts[mod];
          const hasCount = Boolean(MODULE_TABLE[mod]);
          return (
            <Link
              key={mod}
              href={moduleHref(mod)}
              className="group flex flex-col rounded-2xl border border-border bg-white p-5 transition-[border-color,transform,translate] duration-150 hover:-translate-y-0.5 hover:border-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-tint text-maroon">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-ink-muted transition-colors group-hover:text-maroon"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 flex-1">
                <h2 className="text-base font-bold text-ink">{MODULE_LABEL[mod]}</h2>
                <p className="mt-0.5 text-xs text-ink-muted">{MODULE_DESCRIPTION[mod]}</p>
              </div>
              <div className="mt-4 border-t border-border pt-3">
                {hasCount ? (
                  <p className="text-sm text-ink">
                    <span className="text-2xl font-extrabold tabular-nums text-maroon">
                      {count === null || count === undefined ? '—' : count}
                    </span>{' '}
                    <span className="text-ink-muted">{COUNT_LABEL[mod]}</span>
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-maroon">Buka pengaturan</p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
