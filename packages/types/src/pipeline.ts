import { z } from 'zod';
import { LanguageCodeSchema } from './language';
import { IntentSchema } from './intent';
import { EmotionResultSchema } from './emotion';
import { RetrievedVerseSchema } from './scripture';
import { SafetyAssessmentSchema } from './safety';
import { StructuredResponseSchema } from './conversation';

/**
 * Input to the AI pipeline. Either text or an audio reference (for STT). The
 * full pipeline is:
 *   STT → Language Detection → Emotion → Intent → Memory → RAG → LLM
 *       → Safety → Text → TTS
 */
export const PipelineRequestSchema = z.object({
  conversationId: z.string().nullable(),
  /** Provide one of `text` or `audioRef`. */
  text: z.string().optional(),
  /** Storage reference to an uploaded audio clip for transcription. */
  audioRef: z.string().optional(),
  /** Caller's preferred language; pipeline still auto-detects from content. */
  preferredLanguage: LanguageCodeSchema.optional(),
  /** Whether to synthesize speech for the response. */
  wantsAudio: z.boolean().default(false),
});
export type PipelineRequest = z.infer<typeof PipelineRequestSchema>;

/** Per-stage trace, useful for analytics, debugging and evaluation. */
export const PipelineTraceSchema = z.object({
  transcript: z.string().optional(),
  detectedLanguage: LanguageCodeSchema,
  emotion: EmotionResultSchema,
  intent: IntentSchema,
  retrievedVerses: z.array(RetrievedVerseSchema),
  safety: SafetyAssessmentSchema,
  /** Wall-clock ms per stage, keyed by stage name. */
  timings: z.record(z.string(), z.number()).optional(),
});
export type PipelineTrace = z.infer<typeof PipelineTraceSchema>;

export const PipelineResponseSchema = z.object({
  conversationId: z.string(),
  messageId: z.string(),
  language: LanguageCodeSchema,
  /** Final text shown to the user, in their language. */
  text: z.string(),
  structured: StructuredResponseSchema.nullable(),
  audioUrl: z.string().nullable(),
  trace: PipelineTraceSchema,
});
export type PipelineResponse = z.infer<typeof PipelineResponseSchema>;
