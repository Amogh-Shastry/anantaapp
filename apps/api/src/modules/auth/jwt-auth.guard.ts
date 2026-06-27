import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import type { JwtPayload } from './jwt.strategy';

/** Guards routes that require a valid access token. */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

/** Decorator-free helper to read the authenticated user from a request. */
export function currentUser(ctx: ExecutionContext): JwtPayload {
  const req = ctx.switchToHttp().getRequest<Request & { user: JwtPayload }>();
  return req.user;
}
