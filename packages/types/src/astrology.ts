import { z } from 'zod';

/**
 * Internally computed Vedic astrology profile. Per the product spec these
 * values are **never displayed by default** — they exist solely to personalize
 * reflections and guidance. Treat as sensitive personal data.
 */
export const PlanetaryPeriodSchema = z.object({
  planet: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  level: z.enum(['maha', 'antar', 'pratyantar']),
});
export type PlanetaryPeriod = z.infer<typeof PlanetaryPeriodSchema>;

export const PanchangSchema = z.object({
  tithi: z.string(),
  nakshatra: z.string(),
  yoga: z.string(),
  karana: z.string(),
  vara: z.string(), // weekday
});
export type Panchang = z.infer<typeof PanchangSchema>;

export const BirthChartSchema = z.object({
  /** House → list of planets, simplified. */
  houses: z.record(z.string(), z.array(z.string())),
  ascendant: z.string(),
  moonSign: z.string(),
  sunSign: z.string(),
  nakshatra: z.string(),
});
export type BirthChart = z.infer<typeof BirthChartSchema>;

export const AstrologyProfileSchema = z.object({
  birthChart: BirthChartSchema,
  moonSign: z.string(),
  nakshatra: z.string(),
  ascendant: z.string(),
  planetaryPeriods: z.array(PlanetaryPeriodSchema),
  panchang: PanchangSchema,
  /** When this profile was computed. */
  computedAt: z.string(),
});
export type AstrologyProfile = z.infer<typeof AstrologyProfileSchema>;
