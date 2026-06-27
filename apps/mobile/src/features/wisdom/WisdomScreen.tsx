import React from 'react';
import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Body, Caption, GlassCard, Icon, Label, Screen, Title, Typography } from '../../components/ui';
import { useDailyWisdom } from '../../data/hooks';
import { palette } from '../../theme/tokens';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

function ActionIcon({ icon, label }: { icon: Parameters<typeof Icon>[0]['name']; label: string }) {
  return (
    <View className="items-center gap-1">
      <Icon name={icon} size={22} color={palette.onNightMuted} />
      <Caption className="text-on-night-faint">{label}</Caption>
    </View>
  );
}

export function WisdomScreen() {
  const navigation = useNavigation<Nav>();
  const { data } = useDailyWisdom();
  const verse = data?.verse;

  return (
    <Screen scroll contentContainerStyle={{ paddingTop: 12, paddingBottom: 120 }}>
      <View className="flex-row items-center justify-between py-2">
        <View className="flex-row items-center gap-2">
          <View className="w-8 h-8 rounded-full bg-gold/30" />
          <Title className="text-on-night" style={{ fontSize: 20 }}>
            Daily Wisdom
          </Title>
        </View>
        <Icon name="cog-outline" size={22} color={palette.onNight} />
      </View>

      <GlassCard className="rounded-full self-center px-4 py-2 mt-2 mb-md">
        <Label className="text-on-night-muted tracking-[2px]">
          {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} • Morning Reflection
        </Label>
      </GlassCard>

      {/* Verse hero card */}
      <LinearGradient
        colors={['#3a3320', '#6b5a32', '#b79b5b']}
        style={{ borderRadius: 16, overflow: 'hidden', padding: 24, minHeight: 300, justifyContent: 'center' }}
      >
        <Caption className="text-white/80 uppercase tracking-[3px] text-center">
          {verse?.reference ?? 'Bhagavad Gita 2.47'}
        </Caption>
        <Typography variant="serif" className="text-white text-center text-3xl leading-10 mt-md">
          “{verse?.transliteration ?? verse?.translation}”
        </Typography>
        <Body className="text-white/80 text-center mt-md italic">{verse?.translation}</Body>

        <View className="bg-black/30 rounded-md p-md mt-lg">
          <View className="flex-row items-center gap-2">
            <Icon name="white-balance-sunny" size={16} color={palette.gold} />
            <Label className="text-white tracking-wider">Practical Takeaway</Label>
          </View>
          <Body className="text-white/85 mt-2">{data?.practicalTakeaway}</Body>
        </View>

        <View className="flex-row justify-around mt-lg">
          <ActionIcon icon="bookmark-outline" label="Save" />
          <ActionIcon icon="share-variant-outline" label="Share" />
          <ActionIcon icon="volume-high" label="Listen" />
        </View>
      </LinearGradient>

      {/* Reflection */}
      <View className="items-center mt-lg">
        <Title className="text-on-night text-center">Today's Reflection</Title>
        <Body className="text-center mt-2 max-w-[300px]">{data?.reflectionPrompt}</Body>
        <Pressable className="mt-md">
          <GlassCard className="flex-row items-center gap-2 rounded-full px-5 py-3">
            <Icon name="meditation" size={18} color={palette.onNight} />
            <Label className="normal-case tracking-normal text-on-night">Enter Zen Mode</Label>
          </GlassCard>
        </Pressable>
      </View>

      {/* Explore grid */}
      <View className="flex-row flex-wrap gap-gutter mt-lg">
        <GlassCard className="w-full gap-1">
          <Icon name="book-open-page-variant-outline" size={22} color={palette.lotusLight} />
          <Title className="text-on-night mt-1" style={{ fontSize: 18 }}>
            Deep Dive
          </Title>
          <Caption>{`The Philosophy of ${data?.theme ?? 'Non-Attachment'}`}</Caption>
        </GlassCard>
        <View className="flex-row gap-gutter w-full">
          <GlassCard className="flex-1 gap-1">
            <Icon name="microphone-outline" size={20} color={palette.lotusLight} />
            <Label className="normal-case tracking-normal text-on-night mt-1">Listen</Label>
            <Caption>Chanted Verses</Caption>
          </GlassCard>
          <GlassCard className="flex-1 gap-1">
            <Icon name="history" size={20} color={palette.gold} />
            <Label className="normal-case tracking-normal text-on-night mt-1">History</Label>
            <Caption>Past Reflections</Caption>
          </GlassCard>
        </View>
      </View>
    </Screen>
  );
}
