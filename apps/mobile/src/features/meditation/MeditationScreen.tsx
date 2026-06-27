import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { Meditation, MeditationCategory } from '@ananta/types';
import { Body, Caption, GlassCard, Headline, Icon, Label, Screen, Title } from '../../components/ui';
import { useMeditations } from '../../data/hooks';
import { palette } from '../../theme/tokens';

const FILTERS: { id: MeditationCategory | 'all'; label: string }[] = [
  { id: 'guided_breathing', label: 'Guided breathing' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'stress', label: 'Stress' },
  { id: 'focus', label: 'Focus' },
];

function FeaturedCard({ m }: { m: Meditation }) {
  return (
    <LinearGradient
      colors={['#1a2236', '#2a3556', '#4a4a7a']}
      style={{ borderRadius: 16, overflow: 'hidden', padding: 20, minHeight: 200, justifyContent: 'flex-end' }}
    >
      {m.isRecommended ? (
        <View className="self-start bg-white/15 rounded-full px-3 py-1 mb-2">
          <Caption className="text-on-night uppercase tracking-wider">Recommended</Caption>
        </View>
      ) : null}
      <View className="flex-row items-end justify-between">
        <View className="flex-1">
          <Title className="text-on-night">{m.title}</Title>
          <Caption className="mt-1">{`${m.durationMinutes} minutes • ${m.subtitle ?? 'Journey'}`}</Caption>
        </View>
        <View className="w-12 h-12 rounded-full bg-white items-center justify-center">
          <Icon name="play" size={22} color={palette.night} />
        </View>
      </View>
    </LinearGradient>
  );
}

export function MeditationScreen() {
  const navigation = useNavigation();
  const { data = [] } = useMeditations();
  const [filter, setFilter] = useState<string>('guided_breathing');
  const featured = data.find((m) => m.isRecommended) ?? data[0];
  const rest = data.filter((m) => m.id !== featured?.id);

  return (
    <Screen scroll contentContainerStyle={{ paddingTop: 12, paddingBottom: 60 }}>
      <View className="flex-row items-center justify-between py-2">
        <Pressable onPress={() => navigation.goBack()}>
          <Icon name="menu" size={24} color={palette.onNight} />
        </Pressable>
        <Title className="text-on-night" style={{ fontSize: 20 }}>
          Ananta
        </Title>
        <View className="w-8 h-8 rounded-full bg-gold/30" />
      </View>

      <View className="items-center mt-md">
        <Headline className="text-on-night">Meditation</Headline>
        <Body className="mt-1">Find your center in the silence of the infinite.</Body>
      </View>

      <Pressable className="self-center mt-md">
        <GlassCard className="flex-row items-center gap-2 rounded-full px-5 py-2.5">
          <Icon name="hexagon-outline" size={18} color={palette.onNight} />
          <Label className="normal-case tracking-normal text-on-night">Zen Mode</Label>
        </GlassCard>
      </Pressable>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 24 }}>
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <Pressable
              key={f.id}
              onPress={() => setFilter(f.id)}
              className="px-4 py-2.5 rounded-full border"
              style={{ borderColor: active ? palette.onNight : 'rgba(255,255,255,0.15)', backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent' }}
            >
              <Label className={active ? 'normal-case tracking-normal text-on-night' : 'normal-case tracking-normal text-on-night-faint'}>
                {f.label}
              </Label>
            </Pressable>
          );
        })}
      </ScrollView>

      {featured ? <FeaturedCard m={featured} /> : null}

      <View className="gap-gutter mt-gutter">
        {rest.map((m) => (
          <GlassCard key={m.id} className="gap-3">
            <View className="self-center w-12 h-12 rounded-full bg-white/5 items-center justify-center">
              <Icon name={m.category === 'sleep' ? 'weather-night' : 'weather-windy'} size={22} color={palette.onNightMuted} />
            </View>
            <Title className="text-center text-on-night" style={{ fontSize: 20 }}>
              {m.title}
            </Title>
            <Caption className="text-center">{`${m.durationMinutes} minutes • ${m.subtitle ?? 'Guided'}`}</Caption>
            <View className="h-1 rounded-full bg-white/10 overflow-hidden">
              <View style={{ width: '35%', height: '100%', backgroundColor: palette.onNight }} />
            </View>
          </GlassCard>
        ))}
      </View>
    </Screen>
  );
}
