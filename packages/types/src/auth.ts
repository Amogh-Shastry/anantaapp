import { z } from 'zod';
import { AuthProviderSchema, UserSchema } from './user';

export const EmailLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
export type EmailLogin = z.infer<typeof EmailLoginSchema>;

export const EmailRegisterSchema = EmailLoginSchema.extend({
  displayName: z.string().min(1).max(80).optional(),
});
export type EmailRegister = z.infer<typeof EmailRegisterSchema>;

/** OAuth/identity-token login for Google & Apple. */
export const OAuthLoginSchema = z.object({
  provider: z.enum(['google', 'apple']),
  idToken: z.string(),
});
export type OAuthLogin = z.infer<typeof OAuthLoginSchema>;

export const AuthTokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  /** Seconds until the access token expires. */
  expiresIn: z.number().int().positive(),
});
export type AuthTokens = z.infer<typeof AuthTokensSchema>;

export const AuthSessionSchema = z.object({
  user: UserSchema,
  tokens: AuthTokensSchema,
});
export type AuthSession = z.infer<typeof AuthSessionSchema>;

export { AuthProviderSchema };
