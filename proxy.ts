import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Penyegar sesi Supabase untuk Next.js 16 (pengganti middleware.ts).
 * Menyegarkan cookie sesi di setiap permintaan agar Server Component
 * dan Server Action selalu membaca sesi terbaru, lalu menulis cookie
 * yang diperbarui ke respons.
 */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  // Jangan sisipkan logika lain di antara pemanggilan klien dan getUser().
  await supabase.auth.getUser();

  return response;
}

export const config = {
  // Kecualikan seluruh /_next (termasuk HMR websocket & aset dev) agar React tetap terhidrasi.
  matcher: ['/((?!_next/|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
