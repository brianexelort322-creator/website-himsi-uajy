import { Construction } from 'lucide-react';

export default function ModulePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-extrabold tracking-tight text-ink">{title}</h1>
      <div className="mt-5 rounded-2xl border border-border bg-white px-6 py-12 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon-tint text-maroon">
          <Construction className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h2 className="text-lg font-bold text-ink">Modul ini sedang dibangun</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">{description}</p>
      </div>
    </div>
  );
}
