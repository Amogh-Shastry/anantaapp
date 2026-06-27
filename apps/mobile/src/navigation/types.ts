import type { NavigatorScreenParams } from '@react-navigation/native';

/** Auth & onboarding flow (shown when signed out / pre-onboarding). */
export type AuthStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Onboarding: undefined;
};

/** Bottom-tab destinations (the persistent nav bar in the designs). */
export type MainTabParamList = {
  Home: undefined;
  Wisdom: undefined;
  Talk: { conversationId?: string } | undefined;
  Journal: undefined;
  Profile: undefined;
};

/** Root stack hosts the tabs plus full-screen flows (voice, meditation). */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Voice: { conversationId?: string } | undefined;
  Meditation: undefined;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
