import { Controller, Get, Injectable, Module, UseGuards } from '@nestjs/common';
import type { DailyWisdom, LanguageCode, ScriptureSource, Verse } from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Injectable()
export class WisdomService {
  constructor(private readonly prisma: PrismaService) {}

  /** Deterministic "verse of the day" — same verse for everyone on a given date. */
  async today(): Promise<DailyWisdom> {
    const verses = await this.prisma.verse.findMany({ where: { language: 'en' }, take: 200 });
    const dayIndex = Math.floor(Date.now() / 86_400_000);
    const picked = verses.length ? verses[dayIndex % verses.length]! : null;

    const verse: Verse = picked
      ? {
          id: picked.id,
          source: picked.source as ScriptureSource,
          reference: picked.reference,
          chapter: picked.chapter ?? undefined,
          verse: picked.verse ?? undefined,
          original: picked.original ?? undefined,
          transliteration: picked.transliteration ?? undefined,
          translation: picked.translation,
          language: picked.language as LanguageCode,
          takeaway: picked.takeaway ?? undefined,
        }
      : {
          id: 'seed',
          source: 'bhagavad_gita',
          reference: 'Bhagavad Gita 2.47',
          translation:
            'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
          language: 'en',
          takeaway: 'Focus on sincere effort; release attachment to the outcome.',
        };

    return {
      date: new Date().toISOString().slice(0, 10),
      verse,
      reflectionPrompt:
        'Where in your life are you holding too tightly to a result? Can you breathe and let it go just for today?',
      practicalTakeaway: verse.takeaway ?? 'Act with sincerity; release the outcome.',
      theme: 'Non-Attachment',
    };
  }

  async history(): Promise<DailyWisdom[]> {
    return [await this.today()];
  }
}

@Controller('wisdom')
@UseGuards(JwtAuthGuard)
export class WisdomController {
  constructor(private readonly wisdom: WisdomService) {}

  @Get('today')
  today() {
    return this.wisdom.today();
  }

  @Get('history')
  history() {
    return this.wisdom.history();
  }
}

@Module({
  imports: [AuthModule],
  controllers: [WisdomController],
  providers: [WisdomService],
  exports: [WisdomService],
})
export class WisdomModule {}
