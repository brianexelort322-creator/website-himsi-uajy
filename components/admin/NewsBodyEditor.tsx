'use client';

import { useId, useRef } from 'react';
import { FieldWrapper, fieldControlClasses } from '@/components/ui/Field';
import { cn } from '@/lib/utils/cn';

interface NewsBodyEditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

type Action = 'bold' | 'italic' | 'list' | 'heading';

const WRAP: Record<Exclude<Action, 'list' | 'heading'>, { mark: string; sample: string }> = {
  bold: { mark: '**', sample: 'teks tebal' },
  italic: { mark: '*', sample: 'teks miring' },
};

export default function NewsBodyEditor({
  label,
  value,
  onChange,
  hint,
  error,
  placeholder,
  rows = 10,
  required,
}: NewsBodyEditorProps) {
  const autoId = useId();
  const areaId = autoId;
  const ref = useRef<HTMLTextAreaElement>(null);

  function apply(action: Action) {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end);
    let next = value;
    let caretStart = start;
    let caretEnd = end;

    if (action === 'bold' || action === 'italic') {
      const { mark, sample } = WRAP[action];
      const inner = selected || sample;
      const inserted = `${mark}${inner}${mark}`;
      next = value.slice(0, start) + inserted + value.slice(end);
      caretStart = start + mark.length;
      caretEnd = caretStart + inner.length;
    } else {
      const prefix = action === 'list' ? '- ' : '## ';
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const lineEndRaw = value.indexOf('\n', end);
      const lineEnd = lineEndRaw === -1 ? value.length : lineEndRaw;
      const lineText = value.slice(lineStart, lineEnd);
      const hasPrefix = lineText.startsWith(prefix);
      const inner = selected || (action === 'list' ? 'Item daftar' : 'Subjudul');
      const body = hasPrefix ? lineText.slice(prefix.length) : lineText;
      const nextLine = `${prefix}${body}`;

      if (hasPrefix) {
        // Toggle: hapus awalan bila baris sudah berawalan format yang sama.
        next = value.slice(0, lineStart) + lineText.slice(prefix.length) + value.slice(lineEnd);
      } else if (lineText.trim() === '') {
        next = value.slice(0, lineStart) + `${prefix}${inner}` + value.slice(lineEnd);
      } else {
        next = value.slice(0, lineStart) + nextLine + value.slice(lineEnd);
      }
      const caret = lineStart + (hasPrefix ? lineText.length - prefix.length : nextLine.length);
      caretStart = caret;
      caretEnd = caret;
    }

    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caretStart, caretEnd);
    });
  }

  const buttonClass =
    'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-border bg-white px-2 text-xs font-semibold text-ink transition-colors hover:border-maroon/40 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

  return (
    <FieldWrapper label={label} htmlFor={areaId} error={error} required={required}>
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Format teks berita">
          <button
            type="button"
            className={buttonClass}
            onClick={() => apply('bold')}
            title="Tebal (**teks**)"
            aria-label="Tebal"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className={buttonClass}
            onClick={() => apply('italic')}
            title="Miring (*teks*)"
            aria-label="Miring"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            className={buttonClass}
            onClick={() => apply('list')}
            title="Daftar (- item)"
            aria-label="Daftar"
          >
            List
          </button>
          <button
            type="button"
            className={buttonClass}
            onClick={() => apply('heading')}
            title="Subjudul (## Subjudul)"
            aria-label="Subjudul"
          >
            Subjudul
          </button>
        </div>
        <textarea
          ref={ref}
          id={areaId}
          required={required}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${areaId}-error` : hint ? `${areaId}-hint` : undefined}
          className={cn(fieldControlClasses, 'min-h-24', error && 'border-status-critical')}
        />
        <p className="text-xs text-ink-muted">
          Tips: gunakan **tebal**, *miring*, atau tombol toolbar di atas.
        </p>
      </div>
    </FieldWrapper>
  );
}
