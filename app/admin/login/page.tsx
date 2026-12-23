import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import HimsiLogo from '@/components/ui/HimsiLogo';
import LoginForm from '@/components/admin/LoginForm';
import { getCurrentProfile } from '@/lib/auth';
import { SITE_DEFAULTS } from '@/lib/defaults';
import { isSupabaseConfigured } from '@/lib/supabase/env';

export const metadata = {
  title: 'Masuk Pengurus',
};

const GRID_TEXTURE =
  'bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]';

const MAROON_GRADIENT =
  'bg-[linear-gradient(135deg,var(--color-maroon)_0%,var(--color-maroon-dark)_100%)]';

const MAROON_DEPTH =
  'bg-[radial-gradient(ellipse_at_75%_15%,rgba(255,255,255,0.10)_0%,transparent_55%),radial-gradient(ellipse_at_10%_95%,rgba(247,207,26,0.10)_0%,transparent_50%)]';

export default async function AdminLoginPage() {
  const profile = await getCurrentProfile();
  if (profile) redirect('/admin');
  const configured = isSupabaseConfigured();
  const yearLabel = SITE_DEFAULTS.periodLabel;

  return (
    <div className="min-h-screen bg-surface-subtle lg:grid lg:grid-cols-[44%_56%]">
      {/* Panel editorial (desktop) */}
      <aside
        className={`relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between ${MAROON_GRADIENT} p-12 xl:p-16`}
      >
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${GRID_TEXTURE}`} />
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${MAROON_DEPTH}`} />
        {/* Orb aksen tipis */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(247,207,26,0.16)_0%,transparent_68%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(138,28,28,0.55)_0%,transparent_70%)] blur-2xl"
        />

        <div className="animate-fade-up relative flex items-center gap-3">
          <HimsiLogo variant="light" className="h-10 w-10" />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/90 uppercase backdrop-blur-sm">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            HIMSI UAJY · {yearLabel}
          </span>
        </div>

        <div className="animate-fade-up animate-delay-2 relative max-w-md">
          <div aria-hidden="true" className="mb-7 h-[2px] w-10 bg-gold" />
          <h2 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-white xl:text-[2.875rem]">
            Ruang Kelola Informasi Resmi.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            Satu tempat bagi pengurus untuk memperbarui berita, program kerja, pengembangan, dan
            jadwal akademik HIMSI UAJY.
          </p>
        </div>

        <div className="animate-fade-up animate-delay-3 relative space-y-1.5">
          <p className="text-xs font-semibold tracking-[0.08em] text-white/80">
            Red Warriors?
          </p>
          <p className="text-sm font-bold tracking-[0.04em] text-gold">
            Brave. Proud. HIMSI!
          </p>
        </div>
      </aside>

      {/* Kolom form (desktop) + header ringkas (ponsel) */}
      <main className="flex min-h-screen flex-col">
        <div className={`relative overflow-hidden ${MAROON_GRADIENT} px-5 py-5 lg:hidden`}>
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${GRID_TEXTURE}`} />
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${MAROON_DEPTH}`} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(247,207,26,0.16)_0%,transparent_70%)] blur-2xl"
          />
          <div className="relative flex items-center gap-2.5">
            <HimsiLogo variant="light" className="h-9 w-9" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold tracking-tight text-white">HIMSI UAJY</p>
              <p className="text-[11px] text-white/70">Himpunan Mahasiswa Sistem Informasi</p>
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-10 lg:px-10 lg:py-12">
          <div className="w-full max-w-[400px]">
            <div className="animate-fade-up relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xl shadow-black/5 sm:p-8">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gold" />

              <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
                Masuk Pengurus
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Gunakan email dan kata sandi pengurus HIMSI UAJY.
              </p>

              {!configured && (
                <div
                  role="alert"
                  className="mt-6 rounded-lg border border-border bg-surface-subtle px-3.5 py-3 text-xs leading-relaxed text-ink-muted"
                >
                  Supabase belum dikonfigurasi. Salin <code>.env.example</code> menjadi{' '}
                  <code>.env.local</code>, isi kunci proyek Supabase, lalu jalankan ulang server.
                </div>
              )}

              <div className="mt-7">
                <LoginForm />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-ink-muted transition-colors hover:text-maroon focus-visible:outline-maroon"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
