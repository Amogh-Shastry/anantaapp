import { Body, Controller, Get, Injectable, Module, Post, UseGuards } from '@nestjs/common';
import { EmotionSchema, type Dashboard } from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { WisdomModule, WisdomService } from '../wisdom/wisdom.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../auth/jwt.strategy';

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly wisdom: WisdomService,
  ) {}

  /**
   * Builds the dashboard. Per the spec it shows meaningful, non-predictive
   * sections — NEVER raw astrology. Insights are gentle, helpful framings.
   */
  async get(userId: string): Promise<Dashboard> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const lastMood = await this.prisma.moodLog.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    const dailyWisdom = await this.wisdom.today();
    const name = user?.displayName ?? 'Friend';
    const hour = new Date().getHours();
    const greetingTime = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    return {
      greeting: `${greetingTime}, ${name}`,
      greetingSubtitle: 'How is your heart today?',
      currentMood: (lastMood?.mood as Dashboard['currentMood']) ?? null,
      todaysReflection: {
        title: 'Inner Strength',
        body: 'Real power is the quiet resolution to remain kind when the world is not.',
      },
      dailyWisdom,
      insights: [
        { key: 'inner_balance', title: 'Inner Balance', message: 'Tend the quiet you have been cultivating.', value: 0.7 },
        { key: 'relationships', title: 'Relationships', message: 'Let one person feel your kindness today.', value: 0.6 },
        { key: 'career_energy', title: 'Career Energy', message: 'Do the next small thing well.', value: 0.55 },
        { key: 'gratitude', title: 'Gratitude', message: 'Gratitude is quietly reshaping your week.', value: 0.8 },
        { key: 'focus', title: 'Focus', message: 'A short breath may steady your evenings.', value: 0.45 },
      ],
      meditationProgress: 0.4,
      conversationStreak: 0,
      recentReflections: [],
    };
  }

  async setMood(userId: string, mood: string): Promise<void> {
    const parsed = EmotionSchema.parse(mood);
    await this.prisma.moodLog.create({ data: { userId, mood: parsed } });
  }
}

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly dashboard: DashboardService) {}

  @Get()
  get(@CurrentUser() user: JwtPayload) {
    return this.dashboard.get(user.sub);
  }

  @Post('mood')
  setMood(@CurrentUser() user: JwtPayload, @Body() body: { mood: string }) {
    return this.dashboard.setMood(user.sub, body.mood);
  }
}

@Module({
  imports: [AuthModule, WisdomModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
