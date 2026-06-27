import { Injectable, Logger } from '@nestjs/common';
import type { LanguageCode } from '@ananta/types';
import { EnvService } from '../../../common/env.service';

/**
 * Speech-to-Text (pipeline stage 1) and Text-to-Speech (final stage).
 * Provider-agnostic; the default 'mock' provider lets the pipeline run without
 * speech credentials. Wire Google/Whisper/ElevenLabs behind these methods.
 *
 * The TTS voice profile is intentionally "natural, deep, warm, slow,
 * compassionate, peaceful" — and never impersonates a deity.
 */
@Injectable()
export class SpeechService {
  private readonly logger = new Logger(SpeechService.name);

  constructor(private readonly envService: EnvService) {}

  /** Transcribe an uploaded audio clip. Returns text in the spoken language. */
  async transcribe(audioRef: string): Promise<{ text: string; language?: LanguageCode }> {
    const provider = this.envService.get('STT_PROVIDER');
    if (provider === 'mock') {
      this.logger.debug(`Mock STT for ${audioRef}`);
      return { text: '(transcribed speech)' };
    }
    // Provider implementations (google/whisper) plug in here.
    throw new Error(`STT provider "${provider}" not yet implemented.`);
  }

  /** Synthesize calm, warm speech for a response. Returns a playable URL. */
  async synthesize(_text: string, _language: LanguageCode): Promise<string | null> {
    const provider = this.envService.get('TTS_PROVIDER');
    if (provider === 'mock') return null;
    // Provider implementations (google/elevenlabs) plug in here.
    throw new Error(`TTS provider "${provider}" not yet implemented.`);
  }
}
