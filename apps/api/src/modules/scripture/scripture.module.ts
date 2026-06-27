import { Module } from '@nestjs/common';
import { EmbeddingsService } from './embeddings.service';
import { ScriptureService } from './scripture.service';

@Module({
  providers: [EmbeddingsService, ScriptureService],
  exports: [ScriptureService, EmbeddingsService],
})
export class ScriptureModule {}
