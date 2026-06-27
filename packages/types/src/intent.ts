import { z } from 'zod';

/**
 * Detected user intent. Each intent routes to specific scripture sources during
 * retrieval (see `INTENT_SOURCE_ROUTING`).
 */
export const IntentSchema = z.enum([
  'finance',
  'career',
  'relationships',
  'fear',
  'purpose',
  'leadership',
  'grief',
  'general',
]);
export type Intent = z.infer<typeof IntentSchema>;

/** Canonical scripture source identifiers used by the RAG index. */
export const ScriptureSourceSchema = z.enum([
  'bhagavad_gita',
  'ramcharitmanas',
  'chanakya_niti',
  'upanishads',
  'yoga_sutras',
  'commentary',
]);
export type ScriptureSource = z.infer<typeof ScriptureSourceSchema>;

/**
 * Intent → scripture routing, per the product spec. Retrieval is biased toward
 * these sources for the given intent, but not strictly limited to them.
 */
export const INTENT_SOURCE_ROUTING: Record<
  Intent,
  { sources: ScriptureSource[]; chapterHint?: string }
> = {
  finance: { sources: ['chanakya_niti'] },
  career: { sources: ['bhagavad_gita'] },
  relationships: { sources: ['ramcharitmanas', 'bhagavad_gita'] },
  fear: { sources: ['bhagavad_gita'] },
  purpose: { sources: ['upanishads'] },
  leadership: { sources: ['bhagavad_gita', 'chanakya_niti'] },
  // Grief routes specifically to Bhagavad Gita Chapter 2 (the imperishable Self).
  grief: { sources: ['bhagavad_gita'], chapterHint: '2' },
  general: { sources: ['bhagavad_gita', 'upanishads', 'ramcharitmanas'] },
};
