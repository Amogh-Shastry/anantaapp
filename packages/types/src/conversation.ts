import { z } from 'zod';
import { LanguageCodeSchema } from './language';
import { IntentSchema } from './intent';
import { EmotionSchema } from './emotion';
import { VerseSchema } from './scripture';

export const MessageRoleSchema = z.enum(['user', 'assistant', 'system']);
export type MessageRole = z.infer<typeof MessageRoleSchema>;

/**
 * A composed assistant response. Every response should contain the six
 * elements from the product spec: empathy, wisdom, scripture, explanation,
 * a practical action, and a reflection question.
 */
export const StructuredResponseSchema = z.object({
  empathy: z.string(),
  wisdom: z.string(),
  /** Cited verses backing the `wisdom` — never fabricated. */
  scripture: z.array(VerseSchema),
  explanation: z.string(),
  practicalAction: z.string(),
  reflectionQuestion: z.string(),
});
export type StructuredResponse = z.infer<typeof StructuredResponseSchema>;

export const MessageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  role: MessageRoleSchema,
  /** Final rendered text (already in the user's language). */
  content: z.string(),
  language: LanguageCodeSchema,
  /** Present on assistant messages produced by the full pipeline. */
  structured: StructuredResponseSchema.nullable().optional(),
  /** Pipeline metadata, useful for analytics & debugging. */
  detectedIntent: IntentSchema.nullable().optional(),
  detectedEmotion: EmotionSchema.nullable().optional(),
  /** URL to synthesized speech, if TTS ran. */
  audioUrl: z.string().nullable().optional(),
  createdAt: z.string(),
});
export type Message = z.infer<typeof MessageSchema>;

export const ConversationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string(),
  language: LanguageCodeSchema,
  lastMessagePreview: z.string().optional(),
  messageCount: z.number().int().nonnegative(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Conversation = z.infer<typeof ConversationSchema>;
