import type {
  AuthSession,
  Conversation,
  Dashboard,
  DailyWisdom,
  EmailLogin,
  EmailRegister,
  JournalEntry,
  Meditation,
  Message,
  OAuthLogin,
  PipelineRequest,
  PipelineResponse,
  User,
  BirthDetails,
  Consent,
  UserPreferences,
  JourneyStats,
} from '@ananta/types';

/**
 * Repository interfaces — the application talks only to these abstractions.
 * Implementations live in `data/http` (real API) and `data/mock` (offline /
 * development). This is the Repository Pattern boundary.
 */

export interface AuthRepository {
  loginWithEmail(input: EmailLogin): Promise<AuthSession>;
  registerWithEmail(input: EmailRegister): Promise<AuthSession>;
  loginWithOAuth(input: OAuthLogin): Promise<AuthSession>;
  continueAsGuest(): Promise<AuthSession>;
  refresh(): Promise<AuthSession | null>;
  logout(): Promise<void>;
}

export interface UserRepository {
  me(): Promise<User>;
  completeOnboarding(input: {
    birthDetails: BirthDetails;
    preferredLanguage: User['preferences']['language'];
    consent: Consent;
  }): Promise<User>;
  updatePreferences(prefs: Partial<UserPreferences>): Promise<User>;
  stats(): Promise<JourneyStats>;
  /** GDPR: export all user data as a JSON blob. */
  exportData(): Promise<Record<string, unknown>>;
  deleteAccount(): Promise<void>;
}

export interface DashboardRepository {
  get(): Promise<Dashboard>;
  setMood(mood: NonNullable<Dashboard['currentMood']>): Promise<void>;
}

export interface WisdomRepository {
  today(): Promise<DailyWisdom>;
  history(): Promise<DailyWisdom[]>;
}

export interface ChatRepository {
  listConversations(): Promise<Conversation[]>;
  getMessages(conversationId: string): Promise<Message[]>;
  /** Runs the full AI pipeline for a user turn. */
  send(input: PipelineRequest): Promise<PipelineResponse>;
}

export interface JournalRepository {
  list(): Promise<JournalEntry[]>;
  create(input: {
    prompt: string | null;
    mood: JournalEntry['mood'];
    body: string;
    encrypt: boolean;
  }): Promise<JournalEntry>;
}

export interface MeditationRepository {
  list(): Promise<Meditation[]>;
}

export interface Repositories {
  auth: AuthRepository;
  user: UserRepository;
  dashboard: DashboardRepository;
  wisdom: WisdomRepository;
  chat: ChatRepository;
  journal: JournalRepository;
  meditation: MeditationRepository;
}
