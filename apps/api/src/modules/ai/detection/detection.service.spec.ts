import { DetectionService } from './detection.service';

describe('DetectionService', () => {
  const detection = new DetectionService();

  describe('language detection', () => {
    it('detects Devanagari (Hindi)', () => {
      expect(detection.detectLanguage('मुझे शांति चाहिए')).toBe('hi');
    });
    it('detects Tamil', () => {
      expect(detection.detectLanguage('எனக்கு அமைதி வேண்டும்')).toBe('ta');
    });
    it('detects Urdu (Arabic script)', () => {
      expect(detection.detectLanguage('مجھے سکون چاہیے')).toBe('ur');
    });
    it('falls back to preferred language for Latin script', () => {
      expect(detection.detectLanguage('I need some peace', 'en')).toBe('en');
    });
  });

  describe('intent routing', () => {
    it('routes grief language to the grief intent', () => {
      expect(detection.detectIntent('my father passed away last week')).toBe('grief');
    });
    it('routes money worries to finance', () => {
      expect(detection.detectIntent('I am drowning in debt and rent')).toBe('finance');
    });
    it('routes work stress to career', () => {
      expect(detection.detectIntent('the pressure at my job is unbearable')).toBe('career');
    });
  });

  describe('emotion detection', () => {
    it('detects anxiety', () => {
      expect(detection.detectEmotion('I feel so anxious and overwhelmed').primary).toBe('anxious');
    });
    it('detects gratitude', () => {
      expect(detection.detectEmotion('I am so grateful today').primary).toBe('grateful');
    });
  });
});
