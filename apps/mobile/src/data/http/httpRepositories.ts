import type {
  AuthSession,
  Conversation,
  DailyWisdom,
  Dashboard,
  JournalEntry,
  JourneyStats,
  Meditation,
  Message,
  PipelineRequest,
  PipelineResponse,
  User,
} from '@ananta/types';
import { HttpClient } from '../../lib/apiClient';
import { secureStorage, StorageKeys } from '../../lib/storage';
import type { Repositories } from '../repositories';

/**
 * Real API-backed repositories. Endpoint paths mirror the NestJS controllers
 * in `apps/api`. Auth tokens are persisted to secure storage on login/refresh.
 */
async function persistSession(session: AuthSession): Promise<AuthSession> {
  await secureStorage.set(StorageKeys.accessToken, session.tokens.accessToken);
  await secureStorage.set(StorageKeys.refreshToken, session.tokens.refreshToken);
  return session;
}

export function createHttpRepositories(http: HttpClient = new HttpClient()): Repositories {
  return {
    auth: {
      async loginWithEmail(input) {
        return persistSession(await http.post<AuthSession>('/auth/login', input, { anonymous: true }));
      },
      async registerWithEmail(input) {
        return persistSession(await http.post<AuthSession>('/auth/register', input, { anonymous: true }));
      },
      async loginWithOAuth(input) {
        return persistSession(await http.post<AuthSession>('/auth/oauth', input, { anonymous: true }));
      },
      async continueAsGuest() {
        return persistSession(await http.post<AuthSession>('/auth/guest', {}, { anonymous: true }));
      },
      async refresh() {
        const refreshToken = await secureStorage.get(StorageKeys.refreshToken);
        if (!refreshToken) return null;
        return persistSession(
          await http.post<AuthSession>('/auth/refresh', { refreshToken }, { anonymous: true }),
        );
      },
      async logout() {
        await http.post('/auth/logout').catch(() => undefined);
        await secureStorage.remove(StorageKeys.accessToken);
        await secureStorage.remove(StorageKeys.refreshToken);
      },
    },
    user: {
      me: () => http.get<User>('/users/me'),
      completeOnboarding: (input) => http.post<User>('/users/me/onboarding', input),
      updatePreferences: (prefs) => http.patch<User>('/users/me/preferences', prefs),
      stats: () => http.get<JourneyStats>('/users/me/stats'),
      exportData: () => http.get<Record<string, unknown>>('/users/me/export'),
      deleteAccount: () => http.delete<void>('/users/me'),
    },
    dashboard: {
      get: () => http.get<Dashboard>('/dashboard'),
      setMood: (mood) => http.post<void>('/dashboard/mood', { mood }),
    },
    wisdom: {
      today: () => http.get<DailyWisdom>('/wisdom/today'),
      history: () => http.get<DailyWisdom[]>('/wisdom/history'),
    },
    chat: {
      listConversations: () => http.get<Conversation[]>('/conversations'),
      getMessages: (conversationId) =>
        http.get<Message[]>(`/conversations/${conversationId}/messages`),
      send: (input: PipelineRequest) => http.post<PipelineResponse>('/ai/message', input),
    },
    journal: {
      list: () => http.get<JournalEntry[]>('/journal'),
      create: (input) => http.post<JournalEntry>('/journal', input),
    },
    meditation: {
      list: () => http.get<Meditation[]>('/meditations'),
    },
  };
}
