import { Controller, Get, Injectable, Param, UseGuards } from '@nestjs/common';
import { Module } from '@nestjs/common';
import type { Conversation, Message } from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../auth/jwt.strategy';

@Injectable()
export class ConversationsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string): Promise<Conversation[]> {
    const rows = await this.prisma.conversation.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: { _count: { select: { messages: true } }, messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
    });
    return rows.map((c) => ({
      id: c.id,
      userId: c.userId,
      title: c.title,
      language: c.language as Conversation['language'],
      lastMessagePreview: c.messages[0]?.content.slice(0, 80),
      messageCount: c._count.messages,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    }));
  }

  async messages(userId: string, conversationId: string): Promise<Message[]> {
    const rows = await this.prisma.message.findMany({
      where: { conversationId, conversation: { userId } },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map((m) => ({
      id: m.id,
      conversationId: m.conversationId,
      role: m.role as Message['role'],
      content: m.content,
      language: m.language as Message['language'],
      structured: (m.structured as Message['structured']) ?? null,
      detectedIntent: (m.detectedIntent as Message['detectedIntent']) ?? null,
      detectedEmotion: (m.detectedEmotion as Message['detectedEmotion']) ?? null,
      audioUrl: m.audioUrl,
      createdAt: m.createdAt.toISOString(),
    }));
  }
}

@Controller('conversations')
@UseGuards(JwtAuthGuard)
export class ConversationsController {
  constructor(private readonly conversations: ConversationsService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.conversations.list(user.sub);
  }

  @Get(':id/messages')
  messages(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.conversations.messages(user.sub, id);
  }
}

@Module({
  imports: [AuthModule],
  controllers: [ConversationsController],
  providers: [ConversationsService],
})
export class ConversationsModule {}
