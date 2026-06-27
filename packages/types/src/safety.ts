import { z } from 'zod';

/**
 * Crisis categories the safety layer screens for. When triggered, Ananta
 * responds with compassion and encourages immediate professional/emergency help
 * instead of (or alongside) ordinary guidance.
 */
export const SafetyCategorySchema = z.enum([
  'suicidal_ideation',
  'self_harm',
  'violence',
  'medical_emergency',
  'none',
]);
export type SafetyCategory = z.infer<typeof SafetyCategorySchema>;

export const SafetyLevelSchema = z.enum(['none', 'concern', 'crisis']);
export type SafetyLevel = z.infer<typeof SafetyLevelSchema>;

export const SafetyAssessmentSchema = z.object({
  level: SafetyLevelSchema,
  category: SafetyCategorySchema,
  confidence: z.number().min(0).max(1),
  /** If a crisis is detected, the empathetic, help-directing message to surface. */
  interventionMessage: z.string().nullable(),
  /** Region-appropriate helpline info, when available. */
  resources: z
    .array(z.object({ name: z.string(), contact: z.string(), region: z.string() }))
    .default([]),
});
export type SafetyAssessment = z.infer<typeof SafetyAssessmentSchema>;
