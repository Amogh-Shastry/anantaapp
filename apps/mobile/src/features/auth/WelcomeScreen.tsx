import React, { useState } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Display, Icon, Typography } from '../../components/ui';
import { useI18n } from '../../providers/I18nProvider';
import { useAuth } from '../../providers/AuthProvider';
import { useRepositories } from '../../data/container';
import { palette } from '../../theme/tokens';
import type { AuthStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { strings } = useI18n();
  const { setSession } = useAuth();
  const repos = useRepositories();
  const [busy, setBusy] = useState<'guest' | 'account' | null>(null);

  const startAsGuest = async () => {
    setBusy('guest');
    try {
      const session = await repos.auth.continueAsGuest();
      setSession(session);
      navigation.navigate('Onboarding');
    } finally {
      setBusy(null);
    }
  };

  return (
    <LinearGradient colors={['#fbfaf7', '#f5f1ea']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 28, paddingTop: 24 }}>
          <Display className="text-ink text-center" style={{ color: palette.ink, fontSize: 40 }}>
            Ananta
          </Display>

          {/* Hero illustration placeholder — a soft lotus-violet field. */}
          <LinearGradient
            colors={['#e7e3fb', '#dad6f6']}
            style={{
              marginTop: 28,
              height: 320,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="image-outline" size={56} color={palette.lotus} />
          </LinearGradient>

          <View style={{ flex: 1, justifyContent: 'center', marginTop: 12 }}>
            <Typography
              variant="headline"
              className="text-ink text-center"
              style={{ color: palette.ink }}
            >
              {strings.welcome.headline}
            </Typography>
            <Typography variant="bodyLg" className="text-ink/60 text-center mt-sm" style={{ color: 'rgba(26,28,28,0.55)' }}>
              {strings.welcome.subtitle}
            </Typography>
          </View>

          <View style={{ gap: 14, paddingBottom: 8 }}>
            <Button label={strings.welcome.continue} variant="light" loading={busy === 'guest'} onPress={startAsGuest} />
            <Button
              label={strings.welcome.haveAccount}
              variant="ghost"
              className="bg-transparent border-ivory-dim"
              loading={busy === 'account'}
              onPress={startAsGuest}
            />
            <View className="flex-row items-center justify-center gap-2 mt-2">
              <Icon name="white-balance-sunny" size={16} color="rgba(26,28,28,0.4)" />
              <Typography variant="label" className="text-ink/40 tracking-[2px]">
                {strings.welcome.footer}
              </Typography>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
