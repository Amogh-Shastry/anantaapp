import { z } from 'zod';
import { EmotionSchema } from './emotion';

/**
 * A journal entry. The `body` of sensitive entries is end-to-end encrypted on
 * the client; the server only ever sees ciphertext for those (see
 * `isEncrypted`). Non-encrypted fields (mood, prompt, wordCount) remain usable
 * for dashboard stats.
 */
export const JournalEntrySchema = z.object({
  id: z.string(),
  userId: z.string(),
  /** The reflection prompt the entry responds to, if any. */
  prompt: z.string().nullable(),
  mood: EmotionSchema.nullable(),
  /** Plaintext (client-side) OR ciphertext (in transit / at rest). */
  body: z.string(),
  /** When true, `body` is an E2EE ciphertext envelope, not plaintext. */
  isEncrypted: z.boolean(),
  wordCount: z.number().int().nonnegative(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type JournalEntry = z.infer<typeof JournalEntrySchema>;

/** Envelope produced by client-side encryption of a journal body. */
export const EncryptedEnvelopeSchema = z.object({
  /** Base64 ciphertext. */
  ciphertext: z.string(),
  /** Base64 nonce / IV. */
  iv: z.string(),
  /** Key-derivation salt (base64), for password-derived keys. */
  salt: z.string(),
  algorithm: z.literal('aes-256-gcm'),
  version: z.literal(1),
});
export type EncryptedEnvelope = z.infer<typeof EncryptedEnvelopeSchema>;
