import { DEFAULT_LANGUAGE, type LanguageCode } from '@ananta/types';
import { en, type AppStrings } from './strings';
import { hi } from './locales/hi';

export type { AppStrings } from './strings';

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/**
 * Partial overrides per language. English is the complete base. Add new
 * languages here as their translation files are written.
 */
const OVERRIDES: Partial<Record<LanguageCode, DeepPartial<AppStrings>>> = {
  hi,
};

/** Recursively merge a partial override onto a base object (English fallback). */
function deepMerge<T>(base: T, override: DeepPartial<T> | undefined): T {
  if (!override || typeof base !== 'object' || base === null) {
    return (override as T) ?? base;
  }
  const out = { ...base } as Record<string, unknown>;
  for (const key of Object.keys(override) as Array<keyof T>) {
    const value = override[key];
    if (value === undefined) continue;
    const baseValue = (base as Record<string, unknown>)[key as string];
    out[key as string] =
      value && typeof value === 'object' && !Array.isArray(value)
        ? deepMerge(baseValue, value as DeepPartial<unknown>)
        : value;
  }
  return out as T;
}

const CACHE = new Map<LanguageCode, AppStrings>();

/** Returns the fully-resolved string table for a language (English-filled). */
export function getStrings(language: LanguageCode = DEFAULT_LANGUAGE): AppStrings {
  const cached = CACHE.get(language);
  if (cached) return cached;
  const resolved = deepMerge(en, OVERRIDES[language]);
  CACHE.set(language, resolved);
  return resolved;
}

/** Coverage stat (0..1) of how many leaf keys a language explicitly overrides. */
export function translationCoverage(language: LanguageCode): number {
  const override = OVERRIDES[language];
  if (!override) return language === 'en' ? 1 : 0;
  let total = 0;
  let covered = 0;
  const walk = (base: unknown, ov: unknown) => {
    if (base && typeof base === 'object' && !Array.isArray(base)) {
      for (const k of Object.keys(base)) {
        walk((base as Record<string, unknown>)[k], (ov as Record<string, unknown>)?.[k]);
      }
    } else {
      total += 1;
      if (ov !== undefined) covered += 1;
    }
  };
  walk(en, override);
  return total === 0 ? 0 : covered / total;
}
