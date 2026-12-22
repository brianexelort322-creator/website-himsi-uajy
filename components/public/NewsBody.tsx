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
const BOLD_SUBHEADING_PATTERN = /^\*\*([^*\n]{1,80})\*\*$/;

type Item = { kind: 'p'; text: string } | { kind: 'h3'; text: string } | { kind: 'ul'; items: string[] };

/** Pecah satu blok (antar baris kosong) menjadi paragraf, subjudul, dan daftar. */
function parseBlock(block: string): Item[] {
  const lines = block.split('\n');
  const items: Item[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    items.push({ kind: 'p', text: paragraph.join('\n') });
    paragraph = [];
  };
  const flushList = () => {
    if (list.length === 0) return;
    items.push({ kind: 'ul', items: list });
    list = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      flushParagraph();
      continue;
    }
    if (LIST_ITEM_PATTERN.test(line)) {
      flushParagraph();
      list.push(line.replace(LIST_ITEM_PATTERN, ''));
      continue;
    }
    flushList();
    if (line.startsWith('## ')) {
      flushParagraph();
      items.push({ kind: 'h3', text: line.slice(3).trim() });
      continue;
    }
    const bold = BOLD_SUBHEADING_PATTERN.exec(line);
    if (bold && line.length <= 90) {
      flushParagraph();
      items.push({ kind: 'h3', text: bold[1] ?? '' });
      continue;
    }
    paragraph.push(line);
  }
  flushList();
  flushParagraph();
  return items;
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
      {blocks.map((block, blockIndex) =>
        parseBlock(block).map((item, index) => {
          const key = `${blockIndex}-${index}`;
          if (item.kind === 'h3') {
            return (
              <h3 key={key} className={SUBHEADING_CLASS}>
                {renderInline(item.text)}
              </h3>
            );
          }
          if (item.kind === 'ul') {
            return (
              <ul key={key} className="list-disc space-y-1.5 pl-5">
                {item.items.map((line, i) => (
                  <li key={i}>{renderInline(line)}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={key} className="whitespace-pre-line">
              {renderInline(item.text)}
            </p>
          );
        }),
      )}
    </div>
  );
}
