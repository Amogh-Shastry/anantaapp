import { Injectable, NotFoundException } from '@nestjs/common';
import {
  BirthDetailsSchema,
  ConsentSchema,
  LanguageCodeSchema,
  UserPreferencesSchema,
  type JourneyStats,
  type User,
} from '@ananta/types';
import { z } from 'zod';
import { PrismaService } from '../../common/prisma.service';
import { toUserDto } from '../auth/auth.service';
import { AstrologyService } from '../astrology/astrology.service';

const OnboardingSchema = z.object({
  birthDetails: BirthDetailsSchema,
  preferredLanguage: LanguageCodeSchema,
  consent: ConsentSchema,
});

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly astrology: AstrologyService,
  ) {}

  async me(userId: string): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { birthDetails: true, consent: true },
    });
    if (!user) throw new NotFoundException('User not found.');
    const dto = toUserDto(user);
    if (user.birthDetails) {
      dto.birthDetails = {
        name: user.birthDetails.name,
        dateOfBirth: user.birthDetails.dateOfBirth,
        birthPlace: user.birthDetails.birthPlace,
        birthTime: user.birthDetails.birthTime,
        latitude: user.birthDetails.latitude,
        longitude: user.birthDetails.longitude,
      };
    }
    if (user.consent) dto.consent = ConsentSchema.parse(user.consent);
    return dto;
  }

  async completeOnboarding(userId: string, body: unknown): Promise<User> {
    const input = OnboardingSchema.parse(body);

    // Compute & securely store the astrology profile — NEVER displayed by default.
    const profile = this.astrology.compute(input.birthDetails);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: {
          displayName: input.birthDetails.name,
          language: input.preferredLanguage,
          onboardingCompleted: true,
        },
      }),
      this.prisma.birthDetails.upsert({
        where: { userId },
        update: { ...input.birthDetails },
        create: { userId, ...input.birthDetails },
      }),
      this.prisma.consent.upsert({
        where: { userId },
        update: { ...input.consent },
        create: { userId, ...input.consent },
      }),
      this.prisma.astrologyProfile.upsert({
        where: { userId },
        update: {
          moonSign: profile.moonSign,
          nakshatra: profile.nakshatra,
          ascendant: profile.ascendant,
          data: profile as unknown as object,
        },
        create: {
          userId,
          moonSign: profile.moonSign,
          nakshatra: profile.nakshatra,
          ascendant: profile.ascendant,
          data: profile as unknown as object,
        },
      }),
    ]);

    return this.me(userId);
  }

  async updatePreferences(userId: string, body: unknown): Promise<User> {
    const prefs = UserPreferencesSchema.partial().parse(body);
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        language: prefs.language,
        theme: prefs.theme,
        voice: prefs.voice,
        dailyReminderTime: prefs.dailyReminderTime,
        notificationsEnabled: prefs.notificationsEnabled,
        reducedMotion: prefs.reducedMotion,
      },
    });
    return this.me(userId);
  }

  async stats(userId: string): Promise<JourneyStats> {
    const [journalEntries, conversations] = await Promise.all([
      this.prisma.journalEntry.count({ where: { userId } }),
      this.prisma.conversation.count({ where: { userId } }),
    ]);
    return { dayStreak: 0, journalEntries, conversations, savedVerses: 0 };
  }

  /** GDPR: full data export. */
  async exportData(userId: string): Promise<Record<string, unknown>> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        birthDetails: true,
        consent: true,
        conversations: { include: { messages: true } },
        journalEntries: true,
        moods: true,
      },
    });
    return { exportedAt: new Date().toISOString(), user };
  }

  /** GDPR: irreversible account deletion (cascades to all related data). */
  async deleteAccount(userId: string): Promise<void> {
    await this.prisma.user.delete({ where: { id: userId } });
  }
}
