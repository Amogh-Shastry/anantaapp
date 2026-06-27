import { Module } from '@nestjs/common';
import { ScriptureModule } from '../scripture/scripture.module';
import { AuthModule } from '../auth/auth.module';
import { AiController } from './ai.controller';
import { PipelineService } from './pipeline/pipeline.service';
import { DetectionService } from './detection/detection.service';
import { SafetyService } from './safety/safety.service';
import { SpeechService } from './speech/speech.service';
import { AnthropicService } from './llm/anthropic.service';

@Module({
  imports: [ScriptureModule, AuthModule],
  controllers: [AiController],
  providers: [PipelineService, DetectionService, SafetyService, SpeechService, AnthropicService],
  exports: [PipelineService],
})
export class AiModule {}
