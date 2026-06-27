import React from 'react';
import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MOOD_CHIPS, type Emotion } from '@ananta/types';
import {
  Body,
  Caption,
  Chip,
  GlassCard,
  Headline,
  Icon,
  Label,
  Screen,
  TalkButton,
  Title,
  Typography,
} from '../../components/ui';
import { useDashboard, useSetMood } from '../../data/hooks';
import { useI18n } from '../../providers/I18nProvider';
import { palette } from '../../theme/tokens';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

function greetingFor(strings: ReturnType<typeof useI18n>['strings'], name: string): string {
  const hour = new Date().getHours();
  const base =
    hour < 12 ? strings.dashboard.greetingMorning : hour < 17 ? strings.dashboard.greetingAfternoon : strings.dashboard.greetingEvening;
  return `${base}, ${name}`;
}

export function DashboardScreen() {
  const navigation = useNavigation<Nav>();
  const { strings } = useI18n();
  const { data, isLoading } = useDashboard();
  const setMood = useSetMood();

  const quickActions = [
    { key: 'meditate', label: strings.dashboard.meditate, icon: 'meditation' as const, onPress: () => navigation.navigate('Meditation') },
    { key: 'journal', label: strings.dashboard.journal, icon: 'book-edit-outline' as const, onPress: () => navigation.navigate('Main', { screen: 'Journal' }) },
    { key: 'breathing', label: strings.dashboard.breathing, icon: 'weather-windy' as const, onPress: () => navigation.navigate('Meditation') },
  ];

  return (
    <Screen scroll contentContainerStyle={{ paddingTop: 12, paddingBottom: 120 }}>
      {/* Header */}
      <View className="flex-row items-center justify-between py-2">
        <Pressable onPress={() => navigation.navigate('Main', { screen: 'Profile' })} className="w-9 h-9 rounded-full overflow-hidden border border-white/20">
          <LinearGradient colors={['#dec29a', '#9c8230']} style={{ flex: 1 }} />
        </Pressable>
        <Title className="text-on-night" style={{ fontSize: 22 }}>
          Ananta
        </Title>
        <Pressable onPress={() => navigation.navigate('Main', { screen: 'Profile' })}>
          <Icon name="cog-outline" size={24} color={palette.onNight} />
        </Pressable>
      </View>

      {/* Greeting */}
      <View className="items-center mt-md">
        <Headline className="text-center text-on-night">
          {data?.greeting ?? greetingFor(strings, 'Friend')}
        </Headline>
        <Typography variant="bodyLg" className="text-on-night-muted italic mt-1">
          {data?.greetingSubtitle ?? strings.dashboard.heartPrompt}
        </Typography>
      </View>

      {/* Talk button */}
      <View className="items-center py-lg">
        <TalkButton label={strings.dashboard.talk} onPress={() => navigation.navigate('Voice', {})} />
        <Caption className="text-center mt-md max-w-[240px]">{strings.dashboard.talkHint}</Caption>
      </View>

      {/* Current mood */}
      <GlassCard className="gap-md">
        <View className="flex-row items-center justify-between">
          <Label className="tracking-widest">{strings.dashboard.currentMood}</Label>
          <Icon name="star-four-points-outline" size={18} color={palette.onNightFaint} />
        </View>
        <View className="flex-row flex-wrap gap-2">
          {MOOD_CHIPS.map((m) => (
            <Chip
              key={m.id}
              label={m.label}
              selected={data?.currentMood === (m.id as Emotion)}
              onPress={() => setMood.mutate(m.id as Emotion)}
            />
          ))}
        </View>
      </GlassCard>

      {/* Today's reflection */}
      <GlassCard accent className="gap-1 mt-gutter">
        <Caption className="text-gold/70 uppercase tracking-wider">{strings.dashboard.todaysReflection}</Caption>
        <Title className="text-on-night">{data?.todaysReflection.title ?? 'Inner Strength'}</Title>
        <Body className="leading-relaxed">{data?.todaysReflection.body}</Body>
      </GlassCard>

      {/* Today's verse */}
      <Pressable onPress={() => navigation.navigate('Main', { screen: 'Wisdom' })} className="mt-gutter">
        <LinearGradient
          colors={['#131b2e', '#1c2740']}
          style={{ borderRadius: 16, padding: 24, overflow: 'hidden', minHeight: 180, justifyContent: 'flex-end' }}
        >
          <View style={{ position: 'absolute', right: -20, top: -10, opacity: 0.5 }}>
            <Icon name="triangle" size={140} color="rgba(212,175,55,0.18)" />
          </View>
          <Caption className="text-gold uppercase tracking-[3px] mb-2">{strings.dashboard.todaysVerse}</Caption>
          <Typography variant="serif" className="text-on-night text-2xl leading-9">
            “{data?.dailyWisdom.verse.translation ?? 'The light you seek is already within.'}”
          </Typography>
          <Caption className="text-on-night-faint mt-2">{data?.dailyWisdom.verse.reference}</Caption>
        </LinearGradient>
      </Pressable>

      {/* Quick actions */}
      <View className="flex-row gap-gutter mt-gutter">
        {quickActions.map((a) => (
          <Pressable key={a.key} onPress={a.onPress} className="flex-1">
            <GlassCard className="items-center gap-2 py-md">
              <View className="w-12 h-12 rounded-full bg-white/5 items-center justify-center">
                <Icon name={a.icon} size={24} color={palette.onNightMuted} />
              </View>
              <Label className="normal-case tracking-normal text-on-night-faint">{a.label}</Label>
            </GlassCard>
          </Pressable>
        ))}
      </View>

      {isLoading ? <Caption className="text-center mt-md">Gathering your reflections…</Caption> : null}
    </Screen>
  );
}
