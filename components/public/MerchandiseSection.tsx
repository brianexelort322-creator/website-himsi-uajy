'use client';

import { useState } from 'react';
import { ExternalLink, Ruler } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import Reveal from '@/components/public/Reveal';
import Modal from '@/components/ui/Modal';
import { MerchStatusBadge } from '@/components/ui/StatusBadge';
import type { MerchStatus } from '@/lib/status';
import type { MerchandiseItem } from '@/lib/types';
import { formatRupiah } from '@/lib/utils/format';

function getMerchStatus(item: MerchandiseItem): MerchStatus {
  if (item.po_open) return 'Open PO';
  if (item.po_coming_soon) return 'Segera';
  return 'Tutup';
}

export default function MerchandiseSection({ items }: { items: MerchandiseItem[] }) {
  const [guideItem, setGuideItem] = useState<MerchandiseItem | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface-subtle px-6 py-10 text-center text-sm text-ink-muted">
        Belum ada merchandise yang ditampilkan saat ini.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item, index) => {
          const status = getMerchStatus(item);
          return (
            <Reveal key={item.id} delay={(index % 3) * 100} className="h-full">
            <article
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-maroon/40"
            >
              <div className="relative">
                <SmartImage
                  src={item.image_url}
                  fallback="/images/merch-himsi.jpg"
                  alt={item.name}
                  wrapperClassName="aspect-[4/3] w-full"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span aria-hidden="true" className="card-accent card-accent-bottom" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-extrabold tabular-nums text-maroon">
                      {formatRupiah(item.price)}
                    </span>
                    <MerchStatusBadge status={status} />
                  </div>
                  <h3 className="text-base font-bold text-ink transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-maroon motion-reduce:transition-none">
                    {item.name}
                  </h3>
                  <p className="text-sm text-ink-muted">{item.description}</p>

                  {item.sizes.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-xs font-semibold text-ink-muted">Ukuran:</span>
                      {item.sizes.map((size) => (
                        <span
                          key={size}
                          className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 text-xs font-semibold text-ink"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  {item.size_guide && (
                    <button
                      type="button"
                      onClick={() => setGuideItem(item)}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-maroon bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors hover:bg-maroon-tint"
                    >
                      <Ruler className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Panduan Ukuran
                    </button>
                  )}

                  {status === 'Open PO' ? (
                    <a
                      href={item.order_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-bold text-maroon transition-colors hover:bg-gold-hover"
                    >
                      Pesan Merchandise
                      <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      <span className="sr-only">(membuka tab baru)</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-lg bg-status-archived px-4 py-2 text-sm font-semibold text-status-archived-ink"
                    >
                      {status === 'Segera' ? 'Pre-Order Segera Dibuka' : 'Pre-Order Ditutup'}
                    </button>
                  )}
                </div>
              </div>
            </article>
            </Reveal>
          );
        })}
      </div>

      <Modal
        open={guideItem !== null}
        onClose={() => setGuideItem(null)}
        title={guideItem ? `Panduan Ukuran: ${guideItem.name}` : 'Panduan Ukuran'}
      >
        {guideItem && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-ink-muted">{guideItem.size_guide}</p>
            {guideItem.sizes.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {guideItem.sizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-lg border border-border bg-surface-subtle px-3 py-1.5 text-sm font-bold text-maroon"
                  >
                    {size}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
