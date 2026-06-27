import type {
  AuthSession,
  Conversation,
  DailyWisdom,
  Dashboard,
  Intent,
  JournalEntry,
  Meditation,
  Message,
  PipelineRequest,
  PipelineResponse,
  User,
  Verse,
} from '@ananta/types';
import type { Repositories } from '../repositories';
import {
  MOCK_CONVERSATIONS,
  MOCK_DAILY_WISDOM,
  MOCK_DASHBOARD,
  MOCK_JOURNAL,
  MOCK_MEDITATIONS,
  MOCK_MESSAGES,
  MOCK_USER,
  VERSES,
} from './fixtures';

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const id = (p: string) => `${p}_${Math.random().toString(36).slice(2, 9)}`;

function fakeSession(user: User): AuthSession {
  return {
    user,
    tokens: { accessToken: 'mock.access.token', refreshToken: 'mock.refresh.token', expiresIn: 900 },
  };
}

/**
 * Lightweight, keyword-based stand-in for the server pipeline. Detects intent,
 * picks a real verse, and composes the six-part response (empathy, wisdom,
 * scripture, explanation, action, reflection). The real pipeline lives in the
 * NestJS API; this keeps the app fully functional offline.
 */
function detectIntent(text: string): Intent {
  const t = text.toLowerCase();
  if (/(money|finance|salary|debt|invest|wealth)/.test(t)) return 'finance';
  if (/(work|career|job|promotion|deadline|pressure)/.test(t)) return 'career';
  if (/(grief|loss|died|death|passed away|mourning)/.test(t)) return 'grief';
  if (/(afraid|fear|scared|anxious|anxiety|panic)/.test(t)) return 'fear';
  if (/(partner|relationship|family|friend|love|marriage)/.test(t)) return 'relationships';
  if (/(purpose|meaning|why am i|lost|direction)/.test(t)) return 'purpose';
  if (/(lead|team|manage|responsibility)/.test(t)) return 'leadership';
  return 'general';
}

function verseForIntent(intent: Intent): Verse {
  switch (intent) {
    case 'finance':
      return VERSES.chanakya_finance!;
    case 'grief':
      return VERSES.gita_2_20!;
    case 'purpose':
      return VERSES.upanishad_isha_1!;
    default:
      return VERSES.gita_2_47!;
  }
}

function compose(text: string): PipelineResponse['structured'] {
  const intent = detectIntent(text);
  const verse = verseForIntent(intent);
  return {
    empathy:
      'I hear the weight in your words, and I want you to know it is safe to set it down here for a moment.',
    wisdom: 'Even the river that rushes hardest is calm at its depth.',
    scripture: [verse],
    explanation: `${verse.reference} reminds us that ${verse.takeaway ?? 'peace is found in steady, sincere action.'}`,
    practicalAction:
      'Tonight, before sleep, name one thing you did sincerely today — not perfectly, just sincerely.',
    reflectionQuestion: 'What would change if you measured today by your effort rather than its result?',
  };
}

function renderText(s: NonNullable<PipelineResponse['structured']>): string {
  return [s.empathy, s.wisdom, `“${s.scripture[0]?.translation}” — ${s.scripture[0]?.reference}`, s.explanation, s.practicalAction, s.reflectionQuestion].join('\n\n');
}

export function createMockRepositories(): Repositories {
  let currentUser: User = MOCK_USER;
  const conversations = [...MOCK_CONVERSATIONS];
  const messages: Record<string, Message[]> = JSON.parse(JSON.stringify(MOCK_MESSAGES));
  const journal = [...MOCK_JOURNAL];
  let dashboard: Dashboard = MOCK_DASHBOARD;

  return {
    auth: {
      async loginWithEmail() {
        await delay();
        return fakeSession(currentUser);
      },
      async registerWithEmail({ email, displayName }) {
        await delay();
        currentUser = { ...MOCK_USER, email, displayName: displayName ?? 'Friend', onboardingCompleted: false, birthDetails: null };
        return fakeSession(currentUser);
      },
      async loginWithOAuth() {
        await delay();
        return fakeSession(currentUser);
      },
      async continueAsGuest() {
        await delay(150);
        currentUser = {
          ...MOCK_USER,
          id: id('guest'),
          email: null,
          provider: 'guest',
          isGuest: true,
          displayName: 'Friend',
          onboardingCompleted: false,
          birthDetails: null,
        };
        return fakeSession(currentUser);
      },
      async refresh() {
        return fakeSession(currentUser);
      },
      async logout() {
        await delay(100);
      },
    },
    user: {
      async me() {
        await delay(120);
        return currentUser;
      },
      async completeOnboarding({ birthDetails, preferredLanguage, consent }) {
        await delay();
        currentUser = {
          ...currentUser,
          displayName: birthDetails.name,
          birthDetails,
          preferences: { ...currentUser.preferences, language: preferredLanguage },
          consent,
          onboardingCompleted: true,
        };
        return currentUser;
      },
      async updatePreferences(prefs) {
        await delay(120);
        currentUser = { ...currentUser, preferences: { ...currentUser.preferences, ...prefs } };
        return currentUser;
      },
      async stats() {
        await delay(120);
        return { dayStreak: 12, journalEntries: journal.length + 47, conversations: 156, savedVerses: 24 };
      },
      async exportData() {
        await delay();
        return { user: currentUser, conversations, journal };
      },
      async deleteAccount() {
        await delay();
      },
    },
    dashboard: {
      async get() {
        await delay(200);
        return dashboard;
      },
      async setMood(mood) {
        await delay(80);
        dashboard = { ...dashboard, currentMood: mood };
      },
    },
    wisdom: {
      async today(): Promise<DailyWisdom> {
        await delay(150);
        return MOCK_DAILY_WISDOM;
      },
      async history() {
        await delay();
        return [MOCK_DAILY_WISDOM];
      },
    },
    chat: {
      async listConversations() {
        await delay(120);
        return conversations;
      },
      async getMessages(conversationId) {
        await delay(120);
        return messages[conversationId] ?? [];
      },
      async send(input: PipelineRequest): Promise<PipelineResponse> {
        await delay(700);
        const conversationId = input.conversationId ?? id('conv');
        const userText = input.text ?? '(spoken message)';
        const list = (messages[conversationId] ??= []);

        list.push({
          id: id('m'),
          conversationId,
          role: 'user',
          content: userText,
          language: input.preferredLanguage ?? 'en',
          createdAt: new Date().toISOString(),
        });

        const structured = compose(userText)!;
        const text = renderText(structured);
        const assistantMessage: Message = {
          id: id('m'),
          conversationId,
          role: 'assistant',
          content: text,
          language: input.preferredLanguage ?? 'en',
          structured,
          detectedIntent: detectIntent(userText),
          detectedEmotion: 'anxious',
          audioUrl: null,
          createdAt: new Date().toISOString(),
        };
        list.push(assistantMessage);

        if (!conversations.find((c) => c.id === conversationId)) {
          conversations.unshift({
            id: conversationId,
            userId: currentUser.id,
            title: userText.slice(0, 40),
            language: input.preferredLanguage ?? 'en',
            lastMessagePreview: text.slice(0, 60),
            messageCount: list.length,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }

        return {
          conversationId,
          messageId: assistantMessage.id,
          language: assistantMessage.language,
          text,
          structured,
          audioUrl: null,
          trace: {
            detectedLanguage: assistantMessage.language,
            emotion: { primary: 'anxious', confidence: 0.7, secondary: [] },
            intent: assistantMessage.detectedIntent!,
            retrievedVerses: structured.scripture.map((v) => ({ ...v, score: 0.82 })),
            safety: { level: 'none', category: 'none', confidence: 0.99, interventionMessage: null, resources: [] },
          },
        };
      },
    },
    journal: {
      async list() {
        await delay(120);
        return journal;
      },
      async create({ prompt, mood, body, encrypt }): Promise<JournalEntry> {
        await delay(200);
        const entry: JournalEntry = {
          id: id('j'),
          userId: currentUser.id,
          prompt,
          mood,
          body,
          isEncrypted: encrypt,
          wordCount: body.trim().split(/\s+/).filter(Boolean).length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        journal.unshift(entry);
        return entry;
      },
    },
    meditation: {
      async list(): Promise<Meditation[]> {
        await delay(150);
        return MOCK_MEDITATIONS;
      },
    },
  };
}
