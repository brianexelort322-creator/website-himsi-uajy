import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase/public';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' };

/**
 * Bila HEALTH_CHECK_SECRET diisi, header `x-health-secret` wajib cocok.
 * Tanpa secret, endpoint terbuka tetapi hanya mengembalikan status ringkas.
 */
function matchedSecret(request: Request): boolean {
  const secret = process.env.HEALTH_CHECK_SECRET;
  if (!secret) return true;
  const provided = request.headers.get('x-health-secret') ?? '';
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(provided), digest(secret));
}

/** Keep-alive: dipanggil GitHub Actions agar proyek Supabase gratis tidak tidur. */
export async function GET(request: Request) {
  if (!matchedSecret(request)) {
    return NextResponse.json({ status: 'unauthorized' }, { status: 401, headers: NO_STORE });
  }

  const checkedAt = new Date().toISOString();
  const client = createPublicClient();

  if (!client) {
    return NextResponse.json(
      { status: 'ok', database: 'not_configured', checkedAt },
      { headers: NO_STORE },
    );
  }

  const { error } = await client.from('site_settings').select('id').limit(1).maybeSingle();

  if (error) {
    return NextResponse.json(
      { status: 'error', database: 'error', checkedAt },
      { status: 503, headers: NO_STORE },
    );
  }

  return NextResponse.json({ status: 'ok', database: 'ok', checkedAt }, { headers: NO_STORE });
}
