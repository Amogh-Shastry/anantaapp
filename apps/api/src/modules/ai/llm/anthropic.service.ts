import Anthropic from '@anthropic-ai/sdk';
import { Injectable, Logger } from '@nestjs/common';
import { EnvService } from '../../../common/env.service';
import {
  ANANTA_SYSTEM_PROMPT,
  RESPONSE_JSON_SCHEMA,
  type RawStructuredResponse,
} from '../prompts';

/**
 * Wraps the Anthropic Claude SDK. Produces the structured six-part response
 * via Claude's structured outputs so the result is always valid JSON.
 *
 * Model: claude-opus-4-8. Adaptive thinking is enabled for this reasoning-heavy
 * task; effort is set to "medium" as a calm cost/quality balance.
 */
@Injectable()
export class AnthropicService {
  private readonly logger = new Logger(AnthropicService.name);
  private readonly client: Anthropic;

  constructor(private readonly envService: EnvService) {
    this.client = new Anthropic({ apiKey: this.envService.get('ANTHROPIC_API_KEY') });
  }

  async composeResponse(systemExtra: string, userPrompt: string): Promise<RawStructuredResponse> {
    // `thinking: adaptive`, `output_config.effort`, and structured outputs are
    // current Messages API features; the installed SDK's static types lag the
    // live API, so we build the request and cast at the call boundary.
    const params = {
      model: this.envService.get('ANTHROPIC_MODEL'),
      max_tokens: this.envService.get('ANTHROPIC_MAX_TOKENS'),
      thinking: { type: 'adaptive' },
      output_config: {
        effort: 'medium',
        format: { type: 'json_schema', schema: RESPONSE_JSON_SCHEMA },
      },
      system: [
        { type: 'text', text: ANANTA_SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } },
        ...(systemExtra ? [{ type: 'text', text: systemExtra }] : []),
      ],
      messages: [{ role: 'user', content: userPrompt }],
    };

    const response = await this.client.messages.create(
      params as unknown as Anthropic.Messages.MessageCreateParamsNonStreaming,
    );

    if ((response.stop_reason as string) === 'refusal') {
      this.logger.warn('Claude declined to respond; returning a safe fallback.');
      return this.fallback();
    }

    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text') return this.fallback();

    try {
      return JSON.parse(text.text) as RawStructuredResponse;
    } catch {
      this.logger.error('Failed to parse structured response from Claude.');
      return this.fallback();
    }
  }

  /** A general-purpose single-shot completion (used by detection/safety stages). */
  async classify(system: string, user: string, maxTokens = 256): Promise<string> {
    const response = await this.client.messages.create({
      model: this.envService.get('ANTHROPIC_MODEL'),
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    });
    const text = response.content.find((b) => b.type === 'text');
    return text && text.type === 'text' ? text.text.trim() : '';
  }

  private fallback(): RawStructuredResponse {
    const message =
      'I am here with you. Let us simply breathe together for a moment — you do not have to carry everything at once.';
    return {
      empathy: 'I hear you, and I am here with you.',
      wisdom: 'Even in stillness, the heart finds its way.',
      scriptureReferences: [],
      explanation: 'Sometimes the kindest thing is to pause before we act.',
      practicalAction: 'Take three slow breaths, and notice one thing you are grateful for.',
      reflectionQuestion: 'What would it feel like to set this down, just for now?',
      fullText: message,
    };
  }
}
