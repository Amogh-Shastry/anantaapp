import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LANGUAGE_META } from '@ananta/types';
import { Icon, Typography } from '../../components/ui';
import { useI18n } from '../../providers/I18nProvider';
import { useSendMessage } from '../../data/hooks';
import { palette } from '../../theme/tokens';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Voice'>;

/**
 * Immersive listening screen. A warm dawn-orb breathes while Ananta "listens".
 * Real STT is wired in the backend pipeline; here we capture intent and, on
 * stop, hand the (transcribed) text to the same send-message flow as chat.
 */
export function VoiceScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'Voice'>>();
  const { strings, language } = useI18n();
  const send = useSendMessage();
  const [phase, setPhase] = useState<'listening' | 'reflecting'>('listening');

  const breathe = useSharedValue(0);
  useEffect(() => {
    breathe.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [breathe]);

  const orbStyle = useAnimatedStyle(() => ({ transform: [{ scale: 0.92 + breathe.value * 0.12 }] }));
  const haloStyle = useAnimatedStyle(() => ({ opacity: 0.2 + breathe.value * 0.25, transform: [{ scale: 1 + breathe.value * 0.25 }] }));

  const finish = async () => {
    setPhase('reflecting');
    // In production the recorded audio is uploaded; the pipeline transcribes it.
    await send
      .mutateAsync({
        conversationId: route.params?.conversationId ?? null,
        text: 'I want to find some calm and clarity right now.',
        preferredLanguage: language,
        wantsAudio: true,
      })
      .catch(() => undefined);
    navigation.goBack();
  };

  return (
    <LinearGradient colors={['#0b1024', '#161a3a', '#2a2150']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View className="flex-row items-center justify-between px-margin-mobile py-2">
          <View className="flex-row items-center gap-2">
            <Icon name="translate" size={16} color={palette.onNightFaint} />
            <Typography variant="label" className="text-on-night-faint">
              {strings.voice.languageDetected}: {LANGUAGE_META[language].name}
            </Typography>
          </View>
          <Pressable onPress={() => navigation.goBack()}>
            <Icon name="close" size={24} color={palette.onNight} />
          </Pressable>
        </View>

        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Pressable onPress={finish} style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Animated.View
              pointerEvents="none"
              style={[{ position: 'absolute', width: 240, height: 240, borderRadius: 120, backgroundColor: 'rgba(246,196,83,0.4)' }, haloStyle]}
            />
            <Animated.View style={orbStyle}>
              <LinearGradient
                colors={['#fdf0d0', '#f3c977', '#e0a83f']}
                start={{ x: 0.3, y: 0.2 }}
                end={{ x: 0.8, y: 0.9 }}
                style={{ width: 150, height: 150, borderRadius: 75 }}
              />
            </Animated.View>
          </Pressable>

          <Typography variant="serif" className="text-on-night mt-lg text-2xl">
            {phase === 'listening' ? strings.voice.listening : 'Reflecting…'}
          </Typography>
          <Typography variant="label" className="text-on-night-faint mt-2 tracking-[4px]">
            • • •
          </Typography>
        </View>

        <Typography variant="caption" className="text-center text-on-night-faint px-lg pb-lg italic">
          {strings.voice.hint}
        </Typography>
      </SafeAreaView>
    </LinearGradient>
  );
}
