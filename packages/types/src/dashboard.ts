import { z } from 'zod';
import { EmotionSchema } from './emotion';
import { DailyWisdomSchema } from './scripture';

/**
 * The dashboard intentionally shows NO technical astrology. Instead it surfaces
 * meaningful, helpful sections derived (privately) from the user's profile.
 */
export const InsightCardSchema = z.object({
  key: z.enum([
    'inner_balance',
    'relationships',
    'career_energy',
    'gratitude',
    'focus',
  ]),
  title: z.string(),
  /** A gentle, non-predictive summary ("helpful, not predictive"). */
  message: z.string(),
  /** 0..1 gauge value for ring/visual, optional. */
  value: z.number().min(0).max(1).optional(),
});
export type InsightCard = z.infer<typeof InsightCardSchema>;

export const DashboardSchema = z.object({
  greeting: z.string(),
  greetingSubtitle: z.string(),
  currentMood: EmotionSchema.nullable(),
  todaysReflection: z.object({ title: z.string(), body: z.string() }),
  dailyWisdom: DailyWisdomSchema,
  insights: z.array(InsightCardSchema),
  meditationProgress: z.number().min(0).max(1),
  conversationStreak: z.number().int().nonnegative(),
  recentReflections: z.array(
    z.object({ id: z.string(), title: z.string(), date: z.string() }),
  ),
});
export type Dashboard = z.infer<typeof DashboardSchema>;
