import type { DeepPartial } from '../index';
import type { AppStrings } from '../strings';

/**
 * Hindi (हिन्दी) overrides. Partial by design — any missing key falls back to
 * English. This file is the template translators copy for the remaining
 * languages (kn, ta, te, ml, gu, mr, pa, bn, ur).
 */
export const hi: DeepPartial<AppStrings> = {
  welcome: {
    tagline: 'प्राचीन ज्ञान। आधुनिक मार्गदर्शन।',
    headline: 'हर यात्रा एक शांत मन से शुरू होती है।',
    subtitle: 'अनंत शांति के आश्रय में प्रवेश करें और अपनी आंतरिक स्पष्टता को फिर से खोजें।',
    haveAccount: 'पहले से खाता है',
  },
  onboarding: {
    title: 'आपकी यात्रा आरंभ होती है',
    subtitle: 'आपके जन्म विवरण हमें आपके चिंतन और मार्गदर्शन को व्यक्तिगत बनाने में मदद करते हैं।',
    name: 'नाम',
    submit: 'मेरा आश्रय बनाएँ',
  },
  dashboard: {
    greetingMorning: 'सुप्रभात',
    greetingAfternoon: 'नमस्कार',
    greetingEvening: 'शुभ संध्या',
    heartPrompt: 'आज आपका मन कैसा है?',
    talk: 'बात करें',
    talkHint: 'अपना सत्य बोलें। अपनी शांति पाएँ। अनंत सुन रहा है।',
  },
  chat: {
    headline: 'अपनी स्थिरता खोजें।',
    inputPlaceholder: 'अपने विचार साझा करें…',
  },
  voice: {
    listening: 'सुन रहा है…',
  },
};
