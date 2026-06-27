import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import type { AuthProvider, User as PrismaUser } from '@prisma/client';
import type { AuthSession, EmailLogin, EmailRegister, User } from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { EnvService } from '../../common/env.service';
import type { JwtPayload } from './jwt.strategy';

/** Authentication: email/password, OAuth (Google/Apple), and guest sessions. */
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly env: EnvService,
  ) {}

  async register(input: EmailRegister): Promise<AuthSession> {
    const existing = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (existing) throw new ConflictException('An account with this email already exists.');

    const passwordHash = await argon2.hash(input.password);
    const user = await this.prisma.user.create({
      data: {
        email: input.email,
        passwordHash,
        provider: 'email',
        isGuest: false,
        displayName: input.displayName ?? 'Friend',
      },
    });
    return this.session(user);
  }

  async login(input: EmailLogin): Promise<AuthSession> {
    const user = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (!user?.passwordHash || !(await argon2.verify(user.passwordHash, input.password))) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    return this.session(user);
  }

  /**
   * OAuth login. In production, verify the provider ID token (Google/Apple)
   * server-side before trusting the email; that verification plugs in here.
   */
  async oauth(provider: 'google' | 'apple', email: string, displayName: string): Promise<AuthSession> {
    const user = await this.prisma.user.upsert({
      where: { email },
      update: {},
      create: { email, provider: provider as AuthProvider, isGuest: false, displayName },
    });
    return this.session(user);
  }

  async guest(): Promise<AuthSession> {
    const user = await this.prisma.user.create({
      data: { provider: 'guest', isGuest: true, displayName: 'Friend', email: null },
    });
    return this.session(user);
  }

  async refresh(refreshToken: string): Promise<AuthSession> {
    try {
      const payload = await this.jwt.verifyAsync<JwtPayload>(refreshToken, {
        secret: this.env.get('JWT_REFRESH_SECRET'),
      });
      const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
      if (!user) throw new UnauthorizedException();
      return this.session(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token.');
    }
  }

  private async session(user: PrismaUser): Promise<AuthSession> {
    const payload: JwtPayload = { sub: user.id, email: user.email, isGuest: user.isGuest };
    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.env.get('JWT_ACCESS_SECRET'),
      expiresIn: this.env.get('JWT_ACCESS_TTL'),
    });
    const refreshToken = await this.jwt.signAsync(payload, {
      secret: this.env.get('JWT_REFRESH_SECRET'),
      expiresIn: this.env.get('JWT_REFRESH_TTL'),
    });
    return {
      user: toUserDto(user),
      tokens: { accessToken, refreshToken, expiresIn: 900 },
    };
  }
}

/** Maps a Prisma user row to the shared `User` DTO (no secrets). */
export function toUserDto(u: PrismaUser): User {
  return {
    id: u.id,
    email: u.email,
    provider: u.provider,
    isGuest: u.isGuest,
    displayName: u.displayName,
    avatarUrl: u.avatarUrl,
    tagline: u.tagline,
    birthDetails: null,
    preferences: {
      language: (u.language as User['preferences']['language']) ?? 'en',
      theme: (u.theme as User['preferences']['theme']) ?? 'dark',
      voice: u.voice,
      dailyReminderTime: u.dailyReminderTime,
      notificationsEnabled: u.notificationsEnabled,
      reducedMotion: u.reducedMotion,
    },
    consent: {
      privacyPolicyAccepted: false,
      memoryEnabled: false,
      rememberLifeGoals: false,
      rememberFamilyContext: false,
      rememberCareer: false,
      rememberMoodHistory: false,
      rememberPrayerRequests: false,
      analyticsEnabled: false,
    },
    onboardingCompleted: u.onboardingCompleted,
    createdAt: u.createdAt.toISOString(),
  };
}
