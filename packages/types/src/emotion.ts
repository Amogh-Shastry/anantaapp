import { z } from 'zod';

/** Coarse emotion detected from the user's message, used to tune empathy. */
export const EmotionSchema = z.enum([
  'serene',
  'grateful',
  'seeking',
  'anxious',
  'heavy', // sadness / low mood
  'angry',
  'fearful',
  'hopeful',
  'neutral',
]);
export type Emotion = z.infer<typeof EmotionSchema>;

/** Result of the emotion-detection stage. */
export const EmotionResultSchema = z.object({
  primary: EmotionSchema,
  /** 0..1 confidence in the primary emotion. */
  confidence: z.number().min(0).max(1),
  /** Optional secondary signals with their own confidences. */
  secondary: z.array(z.object({ emotion: EmotionSchema, confidence: z.number().min(0).max(1) })),
});
export type EmotionResult = z.infer<typeof EmotionResultSchema>;

/** Moods shown as selectable chips on the dashboard / journal. */
export const MOOD_CHIPS: { id: Emotion; label: string }[] = [
  { id: 'serene', label: 'Serene' },
  { id: 'heavy', label: 'Heavy' },
  { id: 'seeking', label: 'Seeking' },
  { id: 'grateful', label: 'Grateful' },
];
