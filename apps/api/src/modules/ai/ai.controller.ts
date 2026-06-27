import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PipelineRequestSchema, type PipelineResponse } from '@ananta/types';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtPayload } from '../auth/jwt.strategy';
import { PipelineService } from './pipeline/pipeline.service';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly pipeline: PipelineService) {}

  /** Run a full user turn through the AI pipeline. */
  @Post('message')
  message(@CurrentUser() user: JwtPayload, @Body() body: unknown): Promise<PipelineResponse> {
    const input = PipelineRequestSchema.parse(body);
    return this.pipeline.run({
      userId: user.sub,
      conversationId: input.conversationId,
      text: input.text,
      audioRef: input.audioRef,
      preferredLanguage: input.preferredLanguage,
      wantsAudio: input.wantsAudio,
    });
  }
}
