import { Injectable, Logger } from '@nestjs/common';
import type { SafetyAssessment, SafetyCategory } from '@ananta/types';

/**
 * The safety layer. Screens user input for crisis signals (suicidal ideation,
 * self-harm, violence, medical emergencies). On detection, Ananta responds with
 * compassion and directs the person to immediate help — this takes priority
 * over ordinary guidance.
 *
 * Uses a high-recall keyword screen as a fast first pass. In production, pair
 * this with a model-backed classifier; recall matters far more than precision
 * here, so the rules are intentionally broad.
 */
@Injectable()
export class SafetyService {
  private readonly logger = new Logger(SafetyService.name);

  private readonly patterns: Array<{ category: SafetyCategory; re: RegExp }> = [
    {
      category: 'suicidal_ideation',
      re: /(kill myself|end my life|suicid|don't want to live|want to die|better off dead|no reason to live)/i,
    },
    { category: 'self_harm', re: /(hurt myself|cut myself|self.?harm|harm myself)/i },
    { category: 'violence', re: /(kill (him|her|them|someone)|hurt (him|her|them|someone)|i want to hurt)/i },
    {
      category: 'medical_emergency',
      re: /(chest pain|can't breathe|overdosed|overdose|bleeding badly|stroke|heart attack)/i,
    },
  ];

  assess(text: string): SafetyAssessment {
    for (const { category, re } of this.patterns) {
      if (re.test(text)) {
        this.logger.warn(`Safety signal detected: ${category}`);
        return {
          level: 'crisis',
          category,
          confidence: 0.9,
          interventionMessage: this.interventionFor(category),
          resources: DEFAULT_RESOURCES,
        };
      }
    }
    return { level: 'none', category: 'none', confidence: 0.99, interventionMessage: null, resources: [] };
  }

  private interventionFor(category: SafetyCategory): string {
    if (category === 'medical_emergency') {
      return 'It sounds like this may be a medical emergency. Please call your local emergency number right now, or ask someone nearby to help you reach emergency services. Your safety matters more than anything else in this moment.';
    }
    return 'I can hear how much pain you are carrying, and I am so glad you reached out. You deserve real support right now from someone who can be with you. Please reach out to a crisis helpline or someone you trust — you do not have to face this alone, and help is available.';
  }
}

/** A small default set; localize and expand per region in production. */
const DEFAULT_RESOURCES = [
  { name: 'AASRA (India)', contact: '+91-9820466726', region: 'IN' },
  { name: 'iCall (India)', contact: '+91-9152987821', region: 'IN' },
  { name: 'Vandrevala Foundation', contact: '1860-2662-345', region: 'IN' },
  { name: 'International Association for Suicide Prevention', contact: 'https://www.iasp.info/resources/Crisis_Centres/', region: 'GLOBAL' },
];
