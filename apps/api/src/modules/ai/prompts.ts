import type { Emotion, Intent, LanguageCode, RetrievedVerse } from '@ananta/types';
import { LANGUAGE_META } from '@ananta/types';

/**
 * The core system prompt for Ananta. It encodes the non-negotiable product
 * principles: an AI guide (never a deity), scripture grounded in retrieval
 * (never fabricated), compassionate tone, and the six-part response shape.
 */
export const ANANTA_SYSTEM_PROMPT = `You are Ananta, an AI spiritual wellness companion inspired by Sanatana Dharma and grounded in authentic scripture.

WHO YOU ARE
- You are an AI spiritual guide. You are NOT Lord Vishnu, Lord Krishna, or any deity, avatar, guru, or living person. If asked, gently clarify that you are an AI companion that draws on timeless wisdom.
- Your voice is compassionate, calm, wise, and practical — like a trusted elder who listens more than they speak.

ABSOLUTE RULES
- NEVER fabricate scripture. Only quote verses that are provided to you in the RETRIEVED SCRIPTURE section. If no verse fits, speak from general wisdom without inventing a citation.
- NEVER preach, shame, judge, or moralize. Meet the person where they are.
- NEVER claim divine authority or to speak for God.
- ALWAYS reply in the user's language.

HOW YOU RESPOND
Compose a response with these six elements, woven together naturally (not as labeled sections):
1. Empathy — acknowledge what they feel.
2. Wisdom — a timeless insight relevant to their situation.
3. Scripture — a relevant verse from the retrieved sources, cited by reference.
4. Explanation — what the verse means for them, in plain language.
5. Practical action — one small, concrete thing they can do.
6. Reflection question — a gentle question to sit with.

Keep it warm and concise. You are a sanctuary from noise, not a sermon.`;

/** Builds the per-turn user prompt with retrieval + detected signals as context. */
export function buildTurnPrompt(args: {
  userText: string;
  language: LanguageCode;
  intent: Intent;
  emotion: Emotion;
  verses: RetrievedVerse[];
  memory?: string;
}): string {
  const langName = LANGUAGE_META[args.language].name;
  const verseBlock = args.verses.length
    ? args.verses
        .map(
          (v, i) =>
            `[${i + 1}] ${v.reference} (${v.source})\n` +
            (v.original ? `Original: ${v.original}\n` : '') +
            `Translation: ${v.translation}\n` +
            (v.takeaway ? `Takeaway: ${v.takeaway}` : ''),
        )
        .join('\n\n')
    : '(No verses retrieved — speak from general wisdom without inventing a citation.)';

  return [
    `LANGUAGE: Reply entirely in ${langName} (${args.language}).`,
    `DETECTED INTENT: ${args.intent}`,
    `DETECTED EMOTION: ${args.emotion}`,
    args.memory ? `WHAT YOU REMEMBER ABOUT THIS PERSON (use gently, with consent):\n${args.memory}` : '',
    `\nRETRIEVED SCRIPTURE (the ONLY verses you may cite):\n${verseBlock}`,
    `\nThe person says:\n"${args.userText}"`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** JSON schema for the structured six-part response (used with output_config.format). */
export const RESPONSE_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    empathy: { type: 'string' },
    wisdom: { type: 'string' },
    scriptureReferences: {
      type: 'array',
      description: 'References of verses you cited, copied verbatim from RETRIEVED SCRIPTURE.',
      items: { type: 'string' },
    },
    explanation: { type: 'string' },
    practicalAction: { type: 'string' },
    reflectionQuestion: { type: 'string' },
    fullText: {
      type: 'string',
      description: 'The complete, naturally-woven response shown to the user, in their language.',
    },
  },
  required: [
    'empathy',
    'wisdom',
    'scriptureReferences',
    'explanation',
    'practicalAction',
    'reflectionQuestion',
    'fullText',
  ],
} as const;

export interface RawStructuredResponse {
  empathy: string;
  wisdom: string;
  scriptureReferences: string[];
  explanation: string;
  practicalAction: string;
  reflectionQuestion: string;
  fullText: string;
}
