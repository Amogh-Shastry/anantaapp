import type {
  Conversation,
  DailyWisdom,
  Dashboard,
  JournalEntry,
  Meditation,
  Message,
  User,
  Verse,
} from '@ananta/types';

/** Authentic, real verses — never fabricated. Used for offline/dev demo only. */
export const VERSES: Record<string, Verse> = {
  gita_2_47: {
    id: 'gita_2_47',
    source: 'bhagavad_gita',
    reference: 'Bhagavad Gita 2.47',
    chapter: '2',
    verse: '47',
    original: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
    transliteration: 'karmaṇy-evādhikāras te mā phaleṣu kadācana',
    translation:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
    language: 'en',
    takeaway:
      'Focus entirely on the quality of your effort today. Release the anxiety of the outcome and find peace in the act of doing.',
  },
  gita_2_20: {
    id: 'gita_2_20',
    source: 'bhagavad_gita',
    reference: 'Bhagavad Gita 2.20',
    chapter: '2',
    verse: '20',
    transliteration: 'na jāyate mriyate vā kadācin',
    translation:
      'The Self is never born, nor does it ever die; it is unborn, eternal, ever-existing, and primeval.',
    language: 'en',
    takeaway: 'What is essential in you and those you love cannot be destroyed by loss.',
  },
  upanishad_isha_1: {
    id: 'upanishad_isha_1',
    source: 'upanishads',
    reference: 'Isha Upanishad 1',
    translation:
      'All this — whatever exists in this changing universe — is pervaded by the Divine. Find your enjoyment in renunciation; do not covet what belongs to others.',
    language: 'en',
    takeaway: 'Purpose grows not from grasping more, but from recognizing the whole you belong to.',
  },
  chanakya_finance: {
    id: 'chanakya_finance',
    source: 'chanakya_niti',
    reference: 'Chanakya Niti 7.5',
    translation:
      'Do not be very upright in your dealings; straight trees are cut first. Save your wealth for hard times, guard it with wisdom.',
    language: 'en',
    takeaway: 'Prudence with resources is not greed — it is care for your future steadiness.',
  },
};

export const MOCK_USER: User = {
  id: 'user_demo',
  email: 'amogh@deepstation.ai',
  provider: 'email',
  isGuest: false,
  displayName: 'Amogh',
  avatarUrl: null,
  tagline: 'Seeking the silence within.',
  birthDetails: {
    name: 'Amogh',
    dateOfBirth: '1996-04-12',
    birthPlace: 'Bengaluru, India',
    birthTime: '06:30',
    latitude: 12.9716,
    longitude: 77.5946,
  },
  preferences: {
    language: 'en',
    theme: 'dark',
    voice: 'serene',
    dailyReminderTime: '07:00',
    notificationsEnabled: true,
    reducedMotion: false,
  },
  consent: {
    privacyPolicyAccepted: true,
    memoryEnabled: true,
    rememberLifeGoals: true,
    rememberFamilyContext: false,
    rememberCareer: true,
    rememberMoodHistory: true,
    rememberPrayerRequests: false,
    analyticsEnabled: true,
  },
  onboardingCompleted: true,
  createdAt: new Date('2025-01-01').toISOString(),
};

export const MOCK_DAILY_WISDOM: DailyWisdom = {
  date: new Date().toISOString().slice(0, 10),
  verse: VERSES.gita_2_47!,
  reflectionPrompt:
    'Where in your life are you holding too tightly to a result? Can you breathe and let it go just for today?',
  practicalTakeaway: VERSES.gita_2_47!.takeaway!,
  theme: 'Non-Attachment',
};

export const MOCK_DASHBOARD: Dashboard = {
  greeting: 'Good Evening, Amogh',
  greetingSubtitle: 'How is your heart today?',
  currentMood: null,
  todaysReflection: {
    title: 'Inner Strength',
    body: 'Real power is the quiet resolution to remain kind when the world is not.',
  },
  dailyWisdom: MOCK_DAILY_WISDOM,
  insights: [
    {
      key: 'inner_balance',
      title: 'Inner Balance',
      message: 'Your reflections this week lean toward calm. Keep tending that quiet.',
      value: 0.72,
    },
    {
      key: 'relationships',
      title: 'Relationships',
      message: 'You have been thinking of others kindly. Let one person feel it today.',
      value: 0.6,
    },
    {
      key: 'career_energy',
      title: 'Career Energy',
      message: 'Steady effort suits you now more than big leaps. Do the next small thing well.',
      value: 0.55,
    },
    {
      key: 'gratitude',
      title: 'Gratitude',
      message: 'Three entries mentioned thankfulness. Gratitude is quietly reshaping your week.',
      value: 0.8,
    },
    {
      key: 'focus',
      title: 'Focus',
      message: 'Your attention has been scattered in the evenings. A short breath may help.',
      value: 0.45,
    },
  ],
  meditationProgress: 0.4,
  conversationStreak: 12,
  recentReflections: [
    { id: 'r1', title: 'On letting go of control', date: '2 days ago' },
    { id: 'r2', title: 'Gratitude for small mornings', date: '4 days ago' },
    { id: 'r3', title: 'A fear I finally named', date: '6 days ago' },
  ],
};

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    userId: 'user_demo',
    title: 'Pressure at work',
    language: 'en',
    lastMessagePreview: 'Shall we explore a grounding exercise…',
    messageCount: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  conv_1: [
    {
      id: 'm1',
      conversationId: 'conv_1',
      role: 'user',
      content:
        "I've been feeling a lot of pressure at work lately. It's hard to switch off my mind at night.",
      language: 'en',
      createdAt: new Date(Date.now() - 60000).toISOString(),
    },
    {
      id: 'm2',
      conversationId: 'conv_1',
      role: 'assistant',
      content:
        'The mind often seeks to solve tomorrow’s puzzles with today’s tired energy. It is a sign of your dedication, but even the ocean finds rest at the shore. Shall we explore a grounding exercise, or would you like to speak more about what carries the most weight right now?',
      language: 'en',
      detectedEmotion: 'anxious',
      detectedIntent: 'career',
      createdAt: new Date().toISOString(),
    },
  ],
};

export const MOCK_JOURNAL: JournalEntry[] = [
  {
    id: 'j1',
    userId: 'user_demo',
    prompt: 'What are you grateful for today?',
    mood: 'grateful',
    body: 'The quiet of the morning before anyone else woke. A cup of tea. The ability to begin again.',
    isEncrypted: false,
    wordCount: 22,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const MOCK_MEDITATIONS: Meditation[] = [
  {
    id: 'med_1',
    title: 'Echoes of Stillness',
    subtitle: 'Journey',
    category: 'journey',
    durationMinutes: 15,
    coverUrl: null,
    audioUrl: null,
    isRecommended: true,
  },
  {
    id: 'med_2',
    title: 'Breath Awareness',
    subtitle: 'Guided',
    category: 'guided_breathing',
    durationMinutes: 5,
    coverUrl: null,
    audioUrl: null,
    isRecommended: false,
  },
  {
    id: 'med_3',
    title: 'Into Quiet Sleep',
    subtitle: 'Sleep',
    category: 'sleep',
    durationMinutes: 20,
    coverUrl: null,
    audioUrl: null,
    isRecommended: false,
  },
];
