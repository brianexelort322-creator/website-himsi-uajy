import {
  AlertTriangle,
  Archive,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { ComputedOpportunityStatus, EventStatus, MerchStatus } from '@/lib/status';

const BASE =
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap';

export function OpportunityStatusBadge({ status }: { status: ComputedOpportunityStatus }) {
  if (status.kind === 'buka') {
    return (
      <span className={`${BASE} bg-status-open text-white`}>
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        {status.label}
      </span>
    );
  }
  if (status.kind === 'urgensi') {
    return (
      <span className={`${BASE} bg-status-urgent font-bold text-status-urgent-ink`}>
        <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
        {status.label}
      </span>
    );
  }
  if (status.kind === 'kritis') {
    return (
      <span className={`${BASE} bg-status-critical text-white`}>
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        {status.label}
      </span>
    );
  }
  if (status.kind === 'segera') {
    return (
      <span className={`${BASE} bg-status-soon text-white`}>
        <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        {status.label}
      </span>
    );
  }
  return (
    <span className={`${BASE} bg-status-archived text-status-archived-ink`}>
      <Archive className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      {status.label}
    </span>
  );
}

export function EventStatusBadge({ status }: { status: EventStatus }) {
  if (status === 'Berlangsung') {
    return (
      <span className={`${BASE} bg-status-open text-white`}>
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        Berlangsung
      </span>
    );
  }
  if (status === 'Akan Datang') {
    return (
      <span className={`${BASE} bg-status-soon text-white`}>
        <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        Akan Datang
      </span>
    );
  }
  return (
    <span className={`${BASE} bg-status-archived text-status-archived-ink`}>
      <Archive className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      Selesai
    </span>
  );
}

export function MerchStatusBadge({ status }: { status: MerchStatus }) {
  if (status === 'Open PO') {
    return (
      <span className={`${BASE} bg-status-open text-white`}>
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        Open PO
      </span>
    );
  }
  if (status === 'Segera') {
    return (
      <span className={`${BASE} bg-status-soon text-white`}>
        <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        Segera
      </span>
    );
  }
  return (
    <span className={`${BASE} bg-status-archived text-status-archived-ink`}>
      <Archive className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      Tutup
    </span>
  );
}
