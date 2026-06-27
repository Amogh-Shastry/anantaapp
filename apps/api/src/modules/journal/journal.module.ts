import { Body, Controller, Get, Injectable, Module, Post, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { EmotionSchema, type JournalEntry } from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../auth/jwt.strategy';

const CreateEntrySchema = z.object({
  prompt: z.string().nullable(),
  mood: EmotionSchema.nullable(),
  /** Plaintext, or an E2EE ciphertext envelope (JSON string) when encrypt=true. */
  body: z.string(),
  encrypt: z.boolean(),
});

@Injectable()
export class JournalService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string): Promise<JournalEntry[]> {
    const rows = await this.prisma.journalEntry.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map(toDto);
  }

  async create(userId: string, body: unknown): Promise<JournalEntry> {
    const input = CreateEntrySchema.parse(body);
    // For encrypted entries the server stores ciphertext verbatim and cannot read it.
    const wordCount = input.encrypt ? 0 : input.body.trim().split(/\s+/).filter(Boolean).length;
    const row = await this.prisma.journalEntry.create({
      data: {
        userId,
        prompt: input.prompt,
        mood: input.mood,
        body: input.body,
        isEncrypted: input.encrypt,
        wordCount,
      },
    });
    return toDto(row);
  }
}

function toDto(r: {
  id: string;
  userId: string;
  prompt: string | null;
  mood: string | null;
  body: string;
  isEncrypted: boolean;
  wordCount: number;
  createdAt: Date;
  updatedAt: Date;
}): JournalEntry {
  return {
    id: r.id,
    userId: r.userId,
    prompt: r.prompt,
    mood: (r.mood as JournalEntry['mood']) ?? null,
    body: r.body,
    isEncrypted: r.isEncrypted,
    wordCount: r.wordCount,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

@Controller('journal')
@UseGuards(JwtAuthGuard)
export class JournalController {
  constructor(private readonly journal: JournalService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.journal.list(user.sub);
  }

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() body: unknown) {
    return this.journal.create(user.sub, body);
  }
}

@Module({
  imports: [AuthModule],
  controllers: [JournalController],
  providers: [JournalService],
})
export class JournalModule {}
