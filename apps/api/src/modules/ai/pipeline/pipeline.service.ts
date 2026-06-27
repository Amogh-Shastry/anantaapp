import { Injectable, Logger } from '@nestjs/common';
import {
  type LanguageCode,
  type PipelineResponse,
  type StructuredResponse,
} from '@ananta/types';
import { PrismaService } from '../../../common/prisma.service';
import { ScriptureService } from '../../scripture/scripture.service';
import { DetectionService } from '../detection/detection.service';
import { SafetyService } from '../safety/safety.service';
import { SpeechService } from '../speech/speech.service';
import { AnthropicService } from '../llm/anthropic.service';
import { buildTurnPrompt } from '../prompts';

interface RunArgs {
  userId: string;
  conversationId: string | null;
  text?: string;
  audioRef?: string;
  preferredLanguage?: LanguageCode;
  wantsAudio: boolean;
}

/**
 * The AI pipeline orchestrator. Runs every stage in order:
 *
 *   STT → Language → Emotion → Intent → Memory → RAG → LLM → Safety → TTS
 *
 * The safety layer can short-circuit ordinary guidance with a compassionate,
 * help-directing response when a crisis signal is detected.
 */
@Injectable()
export class PipelineService {
  private readonly logger = new Logger(PipelineService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly detection: DetectionService,
    private readonly safety: SafetyService,
    private readonly scripture: ScriptureService,
    private readonly speech: SpeechService,
    private readonly llm: AnthropicService,
  ) {}

  async run(args: RunArgs): Promise<PipelineResponse> {
    const timings: Record<string, number> = {};
    const mark = async <T>(stage: string, fn: () => Promise<T> | T): Promise<T> => {
      const start = Date.now();
      const out = await fn();
      timings[stage] = Date.now() - start;
      return out;
    };

    // 1. Speech-to-Text
    let userText = args.text ?? '';
    let transcript: string | undefined;
    if (!userText && args.audioRef) {
      const stt = await mark('stt', () => this.speech.transcribe(args.audioRef!));
      userText = stt.text;
      transcript = stt.text;
    }

    // 2. Language detection
    const language = await mark('language', () =>
      this.detection.detectLanguage(userText, args.preferredLanguage),
    );

    // 3 & 4. Emotion + intent detection
    const emotion = await mark('emotion', () => this.detection.detectEmotion(userText));
    const intent = await mark('intent', () => this.detection.detectIntent(userText));

    // Safety layer runs early — a crisis takes priority over ordinary guidance.
    const safety = await mark('safety', () => this.safety.assess(userText));

    // 5. Conversation memory (recent turns) — keeps responses contextual.
    const conversation = await this.ensureConversation(args.userId, args.conversationId, userText, language);
    const memory = await mark('memory', () => this.recentContext(conversation.id));

    // 6. Scripture retrieval (RAG)
    const verses = await mark('rag', () =>
      this.scripture.retrieve({ query: userText, intent, language, limit: 3 }),
    );

    // Persist the user's turn.
    await this.prisma.message.create({
      data: { conversationId: conversation.id, role: 'user', content: userText, language },
    });

    // 7 & 8. LLM compose → safety-aware final text.
    let structured: StructuredResponse | null = null;
    let finalText: string;

    if (safety.level === 'crisis' && safety.interventionMessage) {
      // The safety layer overrides ordinary guidance with help-directing care.
      finalText = safety.interventionMessage;
    } else {
      const raw = await mark('llm', () =>
        this.llm.composeResponse(
          '',
          buildTurnPrompt({ userText, language, intent, emotion: emotion.primary, verses, memory }),
        ),
      );
      // Map cited references back to the retrieved verse objects (no fabrication).
      const citedVerses = raw.scriptureReferences
        .map((ref) => verses.find((v) => v.reference === ref))
        .filter((v): v is (typeof verses)[number] => Boolean(v))
        .map(({ score: _score, ...verse }) => verse);

      structured = {
        empathy: raw.empathy,
        wisdom: raw.wisdom,
        scripture: citedVerses,
        explanation: raw.explanation,
        practicalAction: raw.practicalAction,
        reflectionQuestion: raw.reflectionQuestion,
      };
      finalText = raw.fullText;
    }

    // Persist the assistant's turn.
    const assistantMessage = await this.prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'assistant',
        content: finalText,
        language,
        structured: structured as unknown as object,
        detectedIntent: intent,
        detectedEmotion: emotion.primary,
      },
    });

    // Final stage. Text-to-Speech (optional).
    const audioUrl = args.wantsAudio
      ? await mark('tts', () => this.speech.synthesize(finalText, language))
      : null;

    return {
      conversationId: conversation.id,
      messageId: assistantMessage.id,
      language,
      text: finalText,
      structured,
      audioUrl,
      trace: {
        transcript,
        detectedLanguage: language,
        emotion,
        intent,
        retrievedVerses: verses,
        safety,
        timings,
      },
    };
  }

  private async ensureConversation(
    userId: string,
    conversationId: string | null,
    seedText: string,
    language: LanguageCode,
  ) {
    if (conversationId) {
      const existing = await this.prisma.conversation.findFirst({
        where: { id: conversationId, userId },
      });
      if (existing) return existing;
    }
    return this.prisma.conversation.create({
      data: {
        userId,
        language,
        title: seedText.slice(0, 48) || 'New reflection',
      },
    });
  }

  private async recentContext(conversationId: string): Promise<string | undefined> {
    const messages = await this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });
    if (messages.length === 0) return undefined;
    return messages
      .reverse()
      .map((m) => `${m.role === 'user' ? 'Them' : 'You'}: ${m.content}`)
      .join('\n');
  }
}
