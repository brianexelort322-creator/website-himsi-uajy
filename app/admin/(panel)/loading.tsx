import { SkeletonTable } from '@/components/ui/States';

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="skeleton-pulse mb-2 h-8 w-48 rounded bg-border" />
      <div className="skeleton-pulse mb-6 h-4 w-80 max-w-full rounded bg-border" />
      <SkeletonTable rows={6} />
    </div>
  );
}
