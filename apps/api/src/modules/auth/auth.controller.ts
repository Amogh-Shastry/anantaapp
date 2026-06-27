import { Body, Controller, Post } from '@nestjs/common';
import { EmailLoginSchema, EmailRegisterSchema, OAuthLoginSchema } from '@ananta/types';
import { AuthService } from './auth.service';

/**
 * Auth endpoints. Bodies are validated against the shared Zod schemas so the
 * app and API agree on shapes. OAuth here trusts a verified email/name claim;
 * production verifies the provider id token before this point.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  register(@Body() body: unknown) {
    const input = EmailRegisterSchema.parse(body);
    return this.auth.register(input);
  }

  @Post('login')
  login(@Body() body: unknown) {
    const input = EmailLoginSchema.parse(body);
    return this.auth.login(input);
  }

  @Post('oauth')
  oauth(@Body() body: unknown) {
    const input = OAuthLoginSchema.parse(body);
    // The id token would be verified here to extract the email/name.
    const email = `${input.provider}-user@example.com`;
    return this.auth.oauth(input.provider, email, 'Friend');
  }

  @Post('guest')
  guest() {
    return this.auth.guest();
  }

  @Post('refresh')
  refresh(@Body() body: { refreshToken: string }) {
    return this.auth.refresh(body.refreshToken);
  }

  @Post('logout')
  logout() {
    // Stateless JWTs: client discards tokens. Hook revocation/denylist here.
    return { ok: true };
  }
}
