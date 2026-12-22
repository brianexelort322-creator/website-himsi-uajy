import type { ReactNode } from 'react';

const INLINE_PATTERN = /(\*\*\*[^*\n]+\*\*\*|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;

/** Ubah teks dengan **tebal**, *miring*, dan ***tebal miring*** menjadi elemen React murni. */
export function renderInline(text: string): ReactNode[] {
  const parts = text.split(INLINE_PATTERN);
  return parts.map((part, index) => {
    if (!part) return null;
    if (part.startsWith('***') && part.endsWith('***') && part.length > 6) {
      return (
        <strong key={index} className="font-semibold text-neutral-900">
          <em>{part.slice(3, -3)}</em>
        </strong>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-neutral-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

const SUBHEADING_CLASS = 'mt-8 mb-2 text-lg font-semibold text-neutral-900 first:mt-0';
const LIST_ITEM_PATTERN = /^[-*]\s+/;

function Block({ block }: { block: string }) {
  const lines = block.split('\n');
  const nonEmpty = lines.filter((line) => line.trim().length > 0);

  if (nonEmpty.length > 0 && nonEmpty.every((line) => LIST_ITEM_PATTERN.test(line.trim()))) {
    return (
      <ul className="list-disc space-y-1.5 pl-5">
        {nonEmpty.map((line, index) => (
          <li key={index}>{renderInline(line.trim().replace(LIST_ITEM_PATTERN, ''))}</li>
        ))}
      </ul>
    );
  }

  const firstLine = nonEmpty[0] ?? '';
  const first = firstLine.trim();
  if (first.startsWith('## ')) {
    const heading = first.slice(3).trim();
    const rest = lines.slice(lines.indexOf(firstLine) + 1).join('\n').trim();
    return (
      <>
        <h3 className={SUBHEADING_CLASS}>{renderInline(heading)}</h3>
        {rest && <p className="whitespace-pre-line">{renderInline(rest)}</p>}
      </>
    );
  }

  // Baris pendek yang seluruhnya di-bold dianggap subjudul.
  const boldSubheading = /^\*\*([^*\n]{1,80})\*\*$/.exec(block.trim());
  if (boldSubheading && !block.includes('\n')) {
    return <h3 className={SUBHEADING_CLASS}>{boldSubheading[1]}</h3>;
  }

  return <p className="whitespace-pre-line">{renderInline(block)}</p>;
}

export default function NewsBody({ body }: { body: string }) {
  const blocks = body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (blocks.length === 0) {
    return <p className="text-neutral-500">Isi berita belum tersedia.</p>;
  }

  return (
    <div className="space-y-5 text-[15.5px] leading-[1.8] text-neutral-700 md:text-base">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
