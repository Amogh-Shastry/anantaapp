import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { CommonModule } from './common/common.module';
import { HealthController } from './health.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { AstrologyModule } from './modules/astrology/astrology.module';
import { ScriptureModule } from './modules/scripture/scripture.module';
import { AiModule } from './modules/ai/ai.module';
import { ConversationsModule } from './modules/conversations/conversations.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { WisdomModule } from './modules/wisdom/wisdom.module';
import { JournalModule } from './modules/journal/journal.module';
import { MeditationModule } from './modules/meditation/meditation.module';

@Module({
  imports: [
    // Gentle rate limiting — protect the LLM endpoint from abuse.
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
    CommonModule,
    AuthModule,
    AstrologyModule,
    UsersModule,
    ScriptureModule,
    AiModule,
    ConversationsModule,
    DashboardModule,
    WisdomModule,
    JournalModule,
    MeditationModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
