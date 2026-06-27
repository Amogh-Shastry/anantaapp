import { z } from 'zod';

export const MeditationCategorySchema = z.enum([
  'guided_breathing',
  'sleep',
  'stress',
  'focus',
  'gratitude',
  'journey',
]);
export type MeditationCategory = z.infer<typeof MeditationCategorySchema>;

export const MeditationSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  category: MeditationCategorySchema,
  /** Duration in minutes. */
  durationMinutes: z.number().int().positive(),
  /** Background/cover image URL. */
  coverUrl: z.string().nullable().optional(),
  audioUrl: z.string().nullable().optional(),
  isRecommended: z.boolean().default(false),
});
export type Meditation = z.infer<typeof MeditationSchema>;

export const MeditationProgressSchema = z.object({
  meditationId: z.string(),
  /** 0..1 completion. */
  progress: z.number().min(0).max(1),
  lastPlayedAt: z.string(),
  completedSessions: z.number().int().nonnegative(),
});
export type MeditationProgress = z.infer<typeof MeditationProgressSchema>;
