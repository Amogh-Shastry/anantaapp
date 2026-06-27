import type { EncryptedEnvelope } from '@ananta/types';

/**
 * Client-side end-to-end encryption for sensitive journal entries.
 *
 * The plaintext never leaves the device unencrypted: the body is sealed with
 * AES-256-GCM under a key derived from the user's passphrase via PBKDF2. The
 * server only ever stores the `EncryptedEnvelope` ciphertext — it cannot read
 * the entry.
 *
 * Uses the Web Crypto API (`crypto.subtle`), available on web today. On native
 * (Hermes/JSC) install a polyfill such as `react-native-quick-crypto` and the
 * same code path applies; `isCryptoAvailable()` lets callers degrade safely.
 */
const PBKDF2_ITERATIONS = 210_000; // OWASP-aligned for PBKDF2-HMAC-SHA256
const enc = new TextEncoder();
const dec = new TextDecoder();

export function isCryptoAvailable(): boolean {
  return typeof globalThis.crypto !== 'undefined' && !!globalThis.crypto?.subtle;
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  // btoa exists on web & modern RN; fall back to Buffer when present.
  return typeof btoa !== 'undefined' ? btoa(binary) : Buffer.from(bytes).toString('base64');
}

/**
 * Coerce a Uint8Array to BufferSource. Recent TS lib.dom types Uint8Array as
 * generic over ArrayBufferLike (incl. SharedArrayBuffer), which doesn't match
 * the Web Crypto `BufferSource` param; this narrows it safely at the boundary.
 */
function asBuffer(u: Uint8Array): BufferSource {
  return u as unknown as BufferSource;
}

function fromBase64(b64: string): Uint8Array {
  const binary = typeof atob !== 'undefined' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey('raw', asBuffer(enc.encode(passphrase)), 'PBKDF2', false, [
    'deriveKey',
  ]);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: asBuffer(salt), iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function encryptText(plaintext: string, passphrase: string): Promise<EncryptedEnvelope> {
  if (!isCryptoAvailable()) throw new Error('Secure crypto is not available on this platform.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: asBuffer(iv) },
    key,
    asBuffer(enc.encode(plaintext)),
  );
  return {
    ciphertext: toBase64(new Uint8Array(ciphertext)),
    iv: toBase64(iv),
    salt: toBase64(salt),
    algorithm: 'aes-256-gcm',
    version: 1,
  };
}

export async function decryptText(envelope: EncryptedEnvelope, passphrase: string): Promise<string> {
  if (!isCryptoAvailable()) throw new Error('Secure crypto is not available on this platform.');
  const key = await deriveKey(passphrase, fromBase64(envelope.salt));
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: asBuffer(fromBase64(envelope.iv)) },
    key,
    asBuffer(fromBase64(envelope.ciphertext)),
  );
  return dec.decode(plaintext);
}
