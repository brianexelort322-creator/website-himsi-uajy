import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { buttonClasses } from './Button';

export function Skeleton({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton-pulse rounded bg-border ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="skeleton-pulse overflow-hidden rounded-2xl border border-border bg-white"
    >
      <div className="aspect-[4/3] w-full bg-border" />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <div className="h-5 w-20 rounded-md bg-border" />
          <div className="h-5 w-24 rounded-full bg-border" />
        </div>
        <div className="h-6 w-4/5 rounded-md bg-border" />
        <div className="h-4 w-full rounded-md bg-surface-muted" />
        <div className="h-4 w-2/3 rounded-md bg-surface-muted" />
        <div className="pt-2">
          <div className="h-11 w-full rounded-lg bg-border" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div
      aria-hidden="true"
      className="skeleton-pulse overflow-hidden rounded-2xl border border-border bg-white"
    >
      <div className="h-12 bg-maroon" />
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 px-5 py-4">
            <div className="h-4 rounded bg-border" />
            <div className="col-span-2 h-4 rounded bg-border" />
            <div className="h-4 rounded bg-surface-muted" />
            <div className="h-4 rounded bg-surface-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface-subtle px-6 py-12 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon-tint text-maroon">
        {icon ?? <Inbox className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">{description}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = 'Terjadi kesalahan saat memuat data',
  reason,
  onRetry,
}: {
  title?: string;
  reason: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-status-critical bg-white px-6 py-10 text-center"
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-status-critical-soft text-status-critical">
        <AlertTriangle className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">{reason}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={buttonClasses('maroon', 'md', 'mt-5')}>
          <RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Coba Lagi
        </button>
      )}
    </div>
  );
}
