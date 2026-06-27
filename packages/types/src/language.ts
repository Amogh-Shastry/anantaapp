import { z } from 'zod';

/**
 * The 11 languages Ananta supports. Ananta always replies in the language the
 * user spoke. ISO 639-1 codes are used everywhere (`ur` = Urdu, etc.).
 */
export const SUPPORTED_LANGUAGES = [
  'en', // English
  'hi', // Hindi
  'kn', // Kannada
  'ta', // Tamil
  'te', // Telugu
  'ml', // Malayalam
  'gu', // Gujarati
  'mr', // Marathi
  'pa', // Punjabi
  'bn', // Bengali
  'ur', // Urdu
] as const;

export const LanguageCodeSchema = z.enum(SUPPORTED_LANGUAGES);
export type LanguageCode = z.infer<typeof LanguageCodeSchema>;

export interface LanguageMeta {
  code: LanguageCode;
  /** English name. */
  name: string;
  /** Endonym (name in the language itself). */
  nativeName: string;
  /** Text direction. */
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_META: Record<LanguageCode, LanguageMeta> = {
  en: { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  hi: { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  kn: { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr' },
  ta: { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
  te: { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
  ml: { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr' },
  gu: { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr' },
  mr: { code: 'mr', name: 'Marathi', nativeName: 'मराठी', dir: 'ltr' },
  pa: { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr' },
  bn: { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr' },
  ur: { code: 'ur', name: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
};

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
