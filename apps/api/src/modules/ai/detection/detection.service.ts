import { Injectable } from '@nestjs/common';
import {
  DEFAULT_LANGUAGE,
  type Emotion,
  type EmotionResult,
  type Intent,
  type LanguageCode,
} from '@ananta/types';

/**
 * Pipeline stages 2–4: language, emotion, and intent detection.
 *
 * Uses fast, dependency-free heuristics (Unicode script ranges for language,
 * keyword lexicons for emotion/intent). This keeps the pipeline responsive and
 * offline-capable; swap in a model-backed classifier behind the same interface
 * when higher accuracy is needed.
 */
@Injectable()
export class DetectionService {
  detectLanguage(text: string, preferred?: LanguageCode): LanguageCode {
    // Script-range detection for Indic scripts + Urdu (Arabic script).
    const ranges: Array<[RegExp, LanguageCode]> = [
      [/[ಀ-೿]/, 'kn'], // Kannada
      [/[஀-௿]/, 'ta'], // Tamil
      [/[ఀ-౿]/, 'te'], // Telugu
      [/[ഀ-ൿ]/, 'ml'], // Malayalam
      [/[઀-૿]/, 'gu'], // Gujarati
      [/[਀-੿]/, 'pa'], // Punjabi (Gurmukhi)
      [/[ঀ-৿]/, 'bn'], // Bengali
      [/[؀-ۿ]/, 'ur'], // Urdu (Arabic script)
      [/[ऀ-ॿ]/, 'hi'], // Devanagari (Hindi/Marathi share script)
    ];
    for (const [re, code] of ranges) {
      if (re.test(text)) return code;
    }
    // Latin script → fall back to caller preference, else English.
    return preferred ?? DEFAULT_LANGUAGE;
  }

  detectEmotion(text: string): EmotionResult {
    const t = text.toLowerCase();
    const lexicon: Array<[Emotion, RegExp]> = [
      ['fearful', /(afraid|scared|terrified|fear|panic)/],
      ['anxious', /(anxious|anxiety|worried|stress|overwhelmed|nervous)/],
      ['heavy', /(sad|depressed|hopeless|empty|grief|grieving|lost someone|tired of)/],
      ['angry', /(angry|furious|resentful|hate|frustrated)/],
      ['grateful', /(grateful|thankful|blessed|appreciate)/],
      ['hopeful', /(hopeful|excited|looking forward|optimistic)/],
      ['serene', /(calm|peaceful|content|at ease|serene)/],
      ['seeking', /(confused|searching|seeking|don't know|unsure|purpose)/],
    ];
    for (const [emotion, re] of lexicon) {
      if (re.test(t)) return { primary: emotion, confidence: 0.7, secondary: [] };
    }
    return { primary: 'neutral', confidence: 0.5, secondary: [] };
  }

  detectIntent(text: string): Intent {
    const t = text.toLowerCase();
    const lexicon: Array<[Intent, RegExp]> = [
      ['grief', /(grief|died|passed away|loss of|mourning|bereave)/],
      ['finance', /(money|finance|debt|salary|invest|wealth|rent|afford)/],
      ['career', /(work|career|job|promotion|deadline|boss|office|colleague)/],
      ['relationships', /(partner|relationship|marriage|spouse|family|friend|love|breakup)/],
      ['fear', /(afraid|fear|scared|anxious|anxiety|panic)/],
      ['purpose', /(purpose|meaning|why am i|direction|lost in life|calling)/],
      ['leadership', /(lead|leader|team|manage|responsibility|decision)/],
    ];
    for (const [intent, re] of lexicon) {
      if (re.test(t)) return intent;
    }
    return 'general';
  }
}
