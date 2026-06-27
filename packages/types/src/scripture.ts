import { z } from 'zod';
import { LanguageCodeSchema } from './language';
import { ScriptureSourceSchema } from './intent';

/**
 * A single indexed scripture verse. Verses are NEVER fabricated by the LLM —
 * they are retrieved from this index and cited.
 */
export const VerseSchema = z.object({
  id: z.string(),
  source: ScriptureSourceSchema,
  /** Human-readable reference, e.g. "Bhagavad Gita 2.47". */
  reference: z.string(),
  chapter: z.string().optional(),
  verse: z.string().optional(),
  /** Original-language text (e.g. Sanskrit / Awadhi), transliteration, translation. */
  original: z.string().optional(),
  transliteration: z.string().optional(),
  translation: z.string(),
  /** Language of `translation`. */
  language: LanguageCodeSchema,
  /** A short, plain-language takeaway. */
  takeaway: z.string().optional(),
});
export type Verse = z.infer<typeof VerseSchema>;

/** A verse plus its retrieval relevance score, returned by the RAG stage. */
export const RetrievedVerseSchema = VerseSchema.extend({
  /** Cosine similarity (0..1) from the vector search. */
  score: z.number().min(0).max(1),
});
export type RetrievedVerse = z.infer<typeof RetrievedVerseSchema>;

/** "Daily Wisdom" / "Today's Verse" payload for the dashboard. */
export const DailyWisdomSchema = z.object({
  date: z.string(), // ISO date
  verse: VerseSchema,
  reflectionPrompt: z.string(),
  practicalTakeaway: z.string(),
  theme: z.string(),
});
export type DailyWisdom = z.infer<typeof DailyWisdomSchema>;
