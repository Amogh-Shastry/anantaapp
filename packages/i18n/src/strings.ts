/**
 * UI string keys. The English dictionary below is the canonical/base set;
 * every other language provides a partial override and falls back to English
 * for any missing key (see `getStrings`). This keeps the app fully functional
 * while translations are filled in incrementally.
 */
export interface AppStrings {
  common: {
    continue: string;
    cancel: string;
    save: string;
    skip: string;
    next: string;
    back: string;
    done: string;
  };
  welcome: {
    tagline: string;
    headline: string;
    subtitle: string;
    continue: string;
    haveAccount: string;
    footer: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    dob: string;
    birthPlace: string;
    birthPlacePlaceholder: string;
    birthTime: string;
    optional: string;
    language: string;
    consent: string;
    privacyPolicy: string;
    submit: string;
    footnote: string;
  };
  dashboard: {
    greetingMorning: string;
    greetingAfternoon: string;
    greetingEvening: string;
    heartPrompt: string;
    talk: string;
    talkHint: string;
    currentMood: string;
    todaysReflection: string;
    todaysVerse: string;
    meditate: string;
    journal: string;
    breathing: string;
  };
  chat: {
    title: string;
    headline: string;
    subtitle: string;
    inputPlaceholder: string;
  };
  voice: {
    languageDetected: string;
    listening: string;
    hint: string;
  };
  nav: {
    home: string;
    wisdom: string;
    talk: string;
    journal: string;
    profile: string;
  };
  safety: {
    title: string;
    body: string;
    getHelp: string;
  };
}

export const en: AppStrings = {
  common: {
    continue: 'Continue',
    cancel: 'Cancel',
    save: 'Save',
    skip: 'Skip',
    next: 'Next',
    back: 'Back',
    done: 'Done',
  },
  welcome: {
    tagline: 'Ancient Wisdom. Modern Guidance.',
    headline: 'Every journey begins with a peaceful mind.',
    subtitle: 'Step into a sanctuary of infinite peace and rediscover your inner clarity.',
    continue: 'Continue',
    haveAccount: 'Already Have Account',
    footer: 'Sacred Minimalism',
  },
  onboarding: {
    title: 'Your Journey Begins',
    subtitle: 'Your birth details help us personalize your reflections and guidance.',
    name: 'Name',
    namePlaceholder: 'How shall we call you?',
    dob: 'Date of Birth',
    birthPlace: 'Birth Place',
    birthPlacePlaceholder: 'City of birth',
    birthTime: 'Birth Time',
    optional: 'Optional',
    language: 'Preferred Language',
    consent: 'I agree to the Sacred Trust Privacy Policy. My data is encrypted and remains mine alone.',
    privacyPolicy: 'Sacred Trust Privacy Policy',
    submit: 'Create My Sanctuary',
    footnote: 'You can change these details later in your Profile settings.',
  },
  dashboard: {
    greetingMorning: 'Good Morning',
    greetingAfternoon: 'Good Afternoon',
    greetingEvening: 'Good Evening',
    heartPrompt: 'How is your heart today?',
    talk: 'Talk',
    talkHint: 'Speak your truth. Find your peace. Ananta is listening.',
    currentMood: 'Current Mood',
    todaysReflection: "Today's Reflection",
    todaysVerse: "Today's Verse",
    meditate: 'Meditate',
    journal: 'Journal',
    breathing: 'Breathing',
  },
  chat: {
    title: 'Ananta',
    headline: 'Find your stillness.',
    subtitle: 'Ananta is here to guide your thoughts with compassion and clarity.',
    inputPlaceholder: 'Whisper your thoughts…',
  },
  voice: {
    languageDetected: 'Language Detected',
    listening: 'Listening…',
    hint: 'Ananta is listening carefully to your intention.',
  },
  nav: {
    home: 'Home',
    wisdom: 'Wisdom',
    talk: 'Talk',
    journal: 'Journal',
    profile: 'Profile',
  },
  safety: {
    title: 'You are not alone',
    body: 'It sounds like you are carrying something very heavy right now. Please reach out to someone who can help immediately — you deserve support and care.',
    getHelp: 'Get Help Now',
  },
};
