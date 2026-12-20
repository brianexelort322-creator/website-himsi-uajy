import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { OpportunityStatusBadge } from '@/components/ui/StatusBadge';
import { OPPORTUNITY_TYPE_LABEL } from '@/lib/labels';
import { computeOpportunityStatus } from '@/lib/status';
import type { Opportunity } from '@/lib/types';
import { formatDeadlineDateID } from '@/lib/utils/format';
import { CARD_ARROW_CLASS, CARD_TITLE_CLASS } from '@/lib/utils/motion';

/** Kartu peluang untuk grid beranda dan halaman Peluang. */
export default function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const status = computeOpportunityStatus(opportunity.deadline, {
    isUpcoming: opportunity.is_upcoming,
  });

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-colors duration-200 hover:border-maroon/40">
      <span aria-hidden="true" className="card-accent" />
      <Link href={`/peluang/${opportunity.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <SmartImage
          src={opportunity.poster_url}
          fallback="/images/tarts-stage.jpg"
          alt=""
          wrapperClassName="aspect-[16/10] w-full"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md bg-maroon-tint px-2.5 py-0.5 text-xs font-semibold text-maroon">
              {OPPORTUNITY_TYPE_LABEL[opportunity.type]}
            </span>
            <OpportunityStatusBadge status={status} />
          </div>
          <h3 className={`line-clamp-2 text-lg font-bold text-ink ${CARD_TITLE_CLASS}`}>
            <Link href={`/peluang/${opportunity.slug}`} className="text-inherit">
              {opportunity.title}
            </Link>
          </h3>
          <p className="text-xs font-medium text-ink-muted">{opportunity.organizer}</p>
          <div className="space-y-1 border-t border-border pt-2 text-xs text-ink-muted">
            <div className="flex items-center justify-between gap-2">
              <span>Tenggat</span>
              <span className="font-semibold tabular-nums text-ink">
                {formatDeadlineDateID(opportunity.deadline)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-1">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-maroon" strokeWidth={2} aria-hidden="true" />
                <span className="truncate">{opportunity.location}</span>
              </span>
              <span className="shrink-0 font-semibold text-ink">{opportunity.fee}</span>
            </div>
          </div>
        </div>
        <Link
          href={`/peluang/${opportunity.slug}`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
        >
          Lihat Detail
          <ArrowRight
            className={`h-4 w-4 ${CARD_ARROW_CLASS}`}
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
