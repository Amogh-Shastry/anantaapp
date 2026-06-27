import { describe, it, expect } from 'vitest';
import { INTENT_SOURCE_ROUTING, IntentSchema } from '../intent';
import { SUPPORTED_LANGUAGES, LANGUAGE_META } from '../language';

describe('intent → scripture routing', () => {
  it('covers every intent', () => {
    for (const intent of IntentSchema.options) {
      expect(INTENT_SOURCE_ROUTING[intent].sources.length).toBeGreaterThan(0);
    }
  });

  it('routes grief to Bhagavad Gita chapter 2', () => {
    expect(INTENT_SOURCE_ROUTING.grief.sources).toContain('bhagavad_gita');
    expect(INTENT_SOURCE_ROUTING.grief.chapterHint).toBe('2');
  });

  it('routes finance to Chanakya Niti', () => {
    expect(INTENT_SOURCE_ROUTING.finance.sources).toEqual(['chanakya_niti']);
  });
});

describe('languages', () => {
  it('has metadata for all 11 supported languages', () => {
    expect(SUPPORTED_LANGUAGES).toHaveLength(11);
    for (const code of SUPPORTED_LANGUAGES) {
      expect(LANGUAGE_META[code]).toBeDefined();
      expect(LANGUAGE_META[code].nativeName.length).toBeGreaterThan(0);
    }
  });

  it('marks Urdu as right-to-left', () => {
    expect(LANGUAGE_META.ur.dir).toBe('rtl');
  });
});
