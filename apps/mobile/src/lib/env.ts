import Constants from 'expo-constants';
import { ClientEnvSchema, type ClientEnv } from '@ananta/config';

/**
 * Public client config. Reads from process.env (EXPO_PUBLIC_* are inlined at
 * build time) with sane localhost defaults so the app runs out of the box.
 */
function resolve(): ClientEnv {
  const fromProcess = {
    EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
    EXPO_PUBLIC_SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
    EXPO_PUBLIC_POSTHOG_KEY: process.env.EXPO_PUBLIC_POSTHOG_KEY,
    EXPO_PUBLIC_POSTHOG_HOST: process.env.EXPO_PUBLIC_POSTHOG_HOST,
  };
  const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;
  const merged = { ...extra, ...stripUndefined(fromProcess) };
  return ClientEnvSchema.parse(merged);
}

function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;
}

export const env = resolve();

/** Whether to use the in-app mock backend (default true until the API is live). */
export const USE_MOCKS =
  process.env.EXPO_PUBLIC_USE_MOCKS !== 'false';
