import './global.css';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { QueryClientProvider } from '@tanstack/react-query';

import { queryClient } from './src/lib/queryClient';
import { buildRepositories, RepositoriesContext } from './src/data/container';
import { I18nProvider } from './src/providers/I18nProvider';
import { AuthProvider } from './src/providers/AuthProvider';
import { useAppFonts } from './src/theme/useAppFonts';
import { RootNavigator, SplashScreen } from './src/navigation/RootNavigator';

export default function App() {
  const fontsLoaded = useAppFonts();
  const [minTimePassed, setMinTimePassed] = useState(false);

  // Build the data layer (DI composition root) exactly once.
  const repositories = useMemo(() => buildRepositories(), []);

  // Keep the brand splash up briefly even if fonts load instantly.
  React.useEffect(() => {
    const t = setTimeout(() => setMinTimePassed(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const ready = fontsLoaded && minTimePassed;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RepositoriesContext.Provider value={repositories}>
          <QueryClientProvider client={queryClient}>
            <I18nProvider>
              <StatusBar style="light" />
              {ready ? (
                <AuthProvider>
                  <RootNavigator />
                </AuthProvider>
              ) : (
                <View style={{ flex: 1 }}>
                  <SplashScreen />
                </View>
              )}
            </I18nProvider>
          </QueryClientProvider>
        </RepositoriesContext.Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
