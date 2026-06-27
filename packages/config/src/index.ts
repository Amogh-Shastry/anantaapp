import { z } from 'zod';

/**
 * Validated server-side environment configuration. Call `loadServerEnv()` once
 * at boot; it throws a readable error if anything required is missing, so the
 * process fails fast instead of misbehaving at runtime.
 */
export const ServerEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),

  // Datastores
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),

  // Auth
  JWT_ACCESS_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_TTL: z.string().default('30d'),

  // LLM (Anthropic Claude)
  ANTHROPIC_API_KEY: z.string().min(1),
  ANTHROPIC_MODEL: z.string().default('claude-opus-4-8'),
  ANTHROPIC_MAX_TOKENS: z.coerce.number().default(1024),

  // Embeddings (for RAG / pgvector). Provider-agnostic; defaults to a local model.
  EMBEDDINGS_PROVIDER: z.enum(['voyage', 'openai', 'local', 'mock']).default('mock'),
  EMBEDDINGS_API_KEY: z.string().optional(),
  EMBEDDINGS_MODEL: z.string().default('voyage-3'),
  EMBEDDINGS_DIM: z.coerce.number().default(1024),

  // Speech (optional; pipeline degrades gracefully without these)
  STT_PROVIDER: z.enum(['google', 'whisper', 'mock']).default('mock'),
  TTS_PROVIDER: z.enum(['google', 'elevenlabs', 'mock']).default('mock'),
  SPEECH_API_KEY: z.string().optional(),

  // Observability
  SENTRY_DSN: z.string().optional(),
  POSTHOG_API_KEY: z.string().optional(),

  // Push notifications
  FIREBASE_PROJECT_ID: z.string().optional(),
  FIREBASE_CLIENT_EMAIL: z.string().optional(),
  FIREBASE_PRIVATE_KEY: z.string().optional(),

  // CORS
  CORS_ORIGINS: z.string().default('*'),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

export function loadServerEnv(source: NodeJS.ProcessEnv = process.env): ServerEnv {
  const parsed = ServerEnvSchema.safeParse(source);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    throw new Error(`Invalid server environment configuration:\n${issues}`);
  }
  return parsed.data;
}

/**
 * Client (Expo) public configuration. Only NON-secret values belong here —
 * anything bundled into the app is readable by users.
 */
export const ClientEnvSchema = z.object({
  EXPO_PUBLIC_API_URL: z.string().url().default('http://localhost:3000'),
  EXPO_PUBLIC_SENTRY_DSN: z.string().optional(),
  EXPO_PUBLIC_POSTHOG_KEY: z.string().optional(),
  EXPO_PUBLIC_POSTHOG_HOST: z.string().default('https://us.i.posthog.com'),
});
export type ClientEnv = z.infer<typeof ClientEnvSchema>;
