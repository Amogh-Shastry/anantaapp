import { z } from 'zod';
import { LanguageCodeSchema } from './language';

export const AuthProviderSchema = z.enum(['email', 'google', 'apple', 'guest']);
export type AuthProvider = z.infer<typeof AuthProviderSchema>;

/** Birth details collected during onboarding ("Personal Journey"). */
export const BirthDetailsSchema = z.object({
  name: z.string().min(1).max(80),
  /** ISO date (YYYY-MM-DD). */
  dateOfBirth: z.string(),
  birthPlace: z.string().min(1),
  /** Optional, HH:mm. Improves chart accuracy when present. */
  birthTime: z.string().nullable().optional(),
  /** Optional geo-coordinates resolved from birth place. */
  latitude: z.number().nullable().optional(),
  longitude: z.number().nullable().optional(),
});
export type BirthDetails = z.infer<typeof BirthDetailsSchema>;

/** Granular, GDPR-aligned memory/consent toggles. */
export const ConsentSchema = z.object({
  privacyPolicyAccepted: z.boolean(),
  /** Master switch for personalized memory. */
  memoryEnabled: z.boolean().default(false),
  rememberLifeGoals: z.boolean().default(false),
  rememberFamilyContext: z.boolean().default(false),
  rememberCareer: z.boolean().default(false),
  rememberMoodHistory: z.boolean().default(false),
  rememberPrayerRequests: z.boolean().default(false),
  analyticsEnabled: z.boolean().default(false),
});
export type Consent = z.infer<typeof ConsentSchema>;

export const UserPreferencesSchema = z.object({
  language: LanguageCodeSchema,
  theme: z.enum(['light', 'dark', 'system']).default('dark'),
  voice: z.string().default('serene'),
  dailyReminderTime: z.string().nullable().default('07:00'),
  notificationsEnabled: z.boolean().default(true),
  reducedMotion: z.boolean().default(false),
});
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email().nullable(),
  provider: AuthProviderSchema,
  isGuest: z.boolean(),
  displayName: z.string(),
  avatarUrl: z.string().url().nullable().optional(),
  /** Short bio / mantra shown on the profile screen. */
  tagline: z.string().nullable().optional(),
  birthDetails: BirthDetailsSchema.nullable(),
  preferences: UserPreferencesSchema,
  consent: ConsentSchema,
  onboardingCompleted: z.boolean(),
  createdAt: z.string(),
});
export type User = z.infer<typeof UserSchema>;

/** Aggregated "Journey Stats" shown on the profile screen. */
export const JourneyStatsSchema = z.object({
  dayStreak: z.number().int().nonnegative(),
  journalEntries: z.number().int().nonnegative(),
  conversations: z.number().int().nonnegative(),
  savedVerses: z.number().int().nonnegative(),
});
export type JourneyStats = z.infer<typeof JourneyStatsSchema>;
