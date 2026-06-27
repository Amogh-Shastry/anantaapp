import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { palette } from '../theme/tokens';
import { useAuth } from '../providers/AuthProvider';
import type { AuthStackParamList, MainTabParamList, RootStackParamList } from './types';
import { BottomTabBar } from './BottomTabBar';

import { SplashScreen } from '../features/splash/SplashScreen';
import { WelcomeScreen } from '../features/auth/WelcomeScreen';
import { OnboardingScreen } from '../features/onboarding/OnboardingScreen';
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { WisdomScreen } from '../features/wisdom/WisdomScreen';
import { ChatScreen } from '../features/chat/ChatScreen';
import { JournalScreen } from '../features/journal/JournalScreen';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import { VoiceScreen } from '../features/voice/VoiceScreen';
import { MeditationScreen } from '../features/meditation/MeditationScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: palette.night,
    card: palette.night,
    text: palette.onNight,
    primary: palette.gold,
    border: 'transparent',
  },
};

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
      <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
    </AuthStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tabs.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      sceneContainerStyle={{ backgroundColor: palette.night }}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="Home" component={DashboardScreen} />
      <Tabs.Screen name="Wisdom" component={WisdomScreen} />
      <Tabs.Screen name="Talk" component={ChatScreen} />
      <Tabs.Screen name="Journal" component={JournalScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const { status, user } = useAuth();

  if (status === 'loading') {
    return (
      <View style={{ flex: 1, backgroundColor: palette.night, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={palette.gold} />
      </View>
    );
  }

  const needsAuth = status === 'unauthenticated' || !user?.onboardingCompleted;

  return (
    <NavigationContainer theme={navTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {needsAuth ? (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <RootStack.Screen name="Main" component={MainTabs} />
            <RootStack.Screen
              name="Voice"
              component={VoiceScreen}
              options={{ presentation: 'fullScreenModal', animation: 'fade' }}
            />
            <RootStack.Screen
              name="Meditation"
              component={MeditationScreen}
              options={{ presentation: 'card' }}
            />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export { SplashScreen };
