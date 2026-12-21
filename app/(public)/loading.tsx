import { Skeleton, SkeletonCard } from '@/components/ui/States';

export default function Loading() {
  return (
    <div className="bg-surface" aria-busy="true" aria-label="Memuat halaman">
      <div className="bg-maroon-dark pb-14 lg:pb-16">
        <div className="mx-auto max-w-[1280px] px-5 pt-8 lg:px-8 lg:pt-10">
          <div aria-hidden="true" className="skeleton-pulse h-4 w-40 rounded bg-white/20" />
          <div
            aria-hidden="true"
            className="skeleton-pulse mt-6 h-11 w-3/4 max-w-xl rounded bg-white/20"
          />
          <div
            aria-hidden="true"
            className="skeleton-pulse mt-4 h-5 w-full max-w-2xl rounded bg-white/15"
          />
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-full max-w-2xl" />
      </div>
    </div>
  );
}
