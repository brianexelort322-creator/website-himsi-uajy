'use server';

import type { SupabaseClient } from '@supabase/supabase-js';
import { CACHE_TAGS } from '@/lib/cache';
import { deleteRecord, saveRecord } from '@/lib/admin/crud';
import { eventSchema } from '@/lib/admin/schemas';
import type { ActionResult } from '@/lib/admin/result';

type EventPayload = import('zod').infer<typeof eventSchema>;

/** Bagi baris berpemisah "|" menjadi sejumlah kolom; sisa pemisah masuk kolom terakhir. */
function splitFields(line: string, count: number): string[] {
  const parts = line.split('|').map((part) => part.trim());
  if (parts.length <= count) {
    return [...parts, ...Array.from({ length: count - parts.length }, () => '')];
  }
  return [...parts.slice(0, count - 1), parts.slice(count - 1).join(' | ')];
}

function lines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function parseBranches(text: string) {
  return lines(text)
    .map((line, index) => {
      const [name = '', audience = '', fee = '', prize = '', summary = ''] = splitFields(line, 5);
      return { name, audience, fee, prize, summary, sort_order: index + 1 };
    })
    .filter((branch) => branch.name.length > 0);
}

function parseTimeline(text: string) {
  return lines(text)
    .map((line, index) => {
      const [step_label = '', title = '', date_range = '', description = ''] = splitFields(line, 4);
      return { step_label, title, date_range, description, sort_order: index + 1 };
    })
    .filter((step) => step.title.length > 0);
}

function parseFaqs(text: string) {
  return lines(text)
    .map((line, index) => {
      const [question = '', answer = ''] = splitFields(line, 2);
      return { question, answer, sort_order: index + 1 };
    })
    .filter((faq) => faq.question.length > 0 && faq.answer.length > 0);
}

async function syncEventChildren(sb: SupabaseClient, eventId: string, payload: EventPayload): Promise<void> {
  const branches = parseBranches(payload.branches_text).map((row) => ({ ...row, event_id: eventId }));
  const timeline = parseTimeline(payload.timeline_text).map((row) => ({ ...row, event_id: eventId }));
  const faqs = parseFaqs(payload.faqs_text).map((row) => ({ ...row, event_id: eventId }));

  const deletes = await Promise.all([
    sb.from('event_branches').delete().eq('event_id', eventId),
    sb.from('event_timeline').delete().eq('event_id', eventId),
    sb.from('event_faqs').delete().eq('event_id', eventId),
  ]);
  for (const res of deletes) {
    if (res.error) throw res.error;
  }

  const inserts = await Promise.all([
    branches.length > 0 ? sb.from('event_branches').insert(branches) : Promise.resolve({ error: null }),
    timeline.length > 0 ? sb.from('event_timeline').insert(timeline) : Promise.resolve({ error: null }),
    faqs.length > 0 ? sb.from('event_faqs').insert(faqs) : Promise.resolve({ error: null }),
  ]);
  for (const res of inserts) {
    if (res.error) throw res.error;
  }
}

export async function saveEvent(formData: FormData): Promise<ActionResult> {
  return saveRecord(
    {
      table: 'events',
      module: 'program-kerja',
      schema: eventSchema,
      tags: [CACHE_TAGS.events],
      paths: ['/admin/program-kerja', '/program-kerja', '/'],
      stripKeys: ['branches_text', 'timeline_text', 'faqs_text'],
      labels: {
        created: 'Program kerja berhasil ditambahkan.',
        updated: 'Program kerja berhasil diperbarui.',
      },
      afterSave: syncEventChildren,
    },
    formData,
  );
}

export async function deleteEvent(formData: FormData): Promise<ActionResult> {
  return deleteRecord(
    {
      table: 'events',
      module: 'program-kerja',
      tags: [CACHE_TAGS.events],
      paths: ['/admin/program-kerja', '/program-kerja', '/'],
      label: 'Program kerja',
    },
    formData,
  );
}
