import React from 'react';
import { Alert, Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Body, Button, Caption, GlassCard, Icon, Label, Screen, Title, Typography } from '../../components/ui';
import { Icon as IconCmp, type IconName } from '../../components/ui/Icon';
import { useJourneyStats } from '../../data/hooks';
import { useAuth } from '../../providers/AuthProvider';
import { useI18n } from '../../providers/I18nProvider';
import { useRepositories } from '../../data/container';
import { LANGUAGE_META } from '@ananta/types';
import { palette } from '../../theme/tokens';

function StatCard({ icon, value, label }: { icon: IconName; value: string; label: string }) {
  return (
    <GlassCard className="flex-1 items-center gap-1 py-md">
      <IconCmp name={icon} size={20} color={palette.gold} />
      <Title className="text-on-night" style={{ fontSize: 22 }}>
        {value}
      </Title>
      <Caption className="uppercase tracking-wider text-center">{label}</Caption>
    </GlassCard>
  );
}

function SettingRow({
  icon,
  title,
  subtitle,
  right,
  danger,
  onPress,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  danger?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 py-3.5">
      <View className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
        <IconCmp name={icon} size={20} color={danger ? palette.error : palette.lotusLight} />
      </View>
      <View className="flex-1">
        <Label className={`normal-case tracking-normal ${danger ? 'text-error' : 'text-on-night'}`}>{title}</Label>
        {subtitle ? <Caption>{subtitle}</Caption> : null}
      </View>
      {right ?? (!danger ? <Icon name="chevron-right" size={20} color={palette.onNightFaint} /> : null)}
    </Pressable>
  );
}

export function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { strings, language } = useI18n();
  const { data: stats } = useJourneyStats();
  const repos = useRepositories();

  const confirmDelete = () => {
    Alert.alert('Delete Account', 'This permanently erases your sanctuary and all data. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await repos.user.deleteAccount();
          await signOut();
        },
      },
    ]);
  };

  const exportData = async () => {
    await repos.user.exportData();
    Alert.alert('Data Export', 'Your data export has been prepared and will be sent to your email.');
  };

  return (
    <Screen scroll contentContainerStyle={{ paddingTop: 12, paddingBottom: 130 }}>
      <View className="flex-row items-center justify-between py-2">
        <Title className="text-on-night" style={{ fontSize: 22 }}>
          Ananta
        </Title>
        <Icon name="cog-outline" size={22} color={palette.onNight} />
      </View>

      {/* Avatar + identity */}
      <View className="items-center mt-md">
        <LinearGradient colors={['#dec29a', '#9c8230']} style={{ width: 110, height: 110, borderRadius: 55 }} />
        <Title className="text-on-night mt-md">{user?.displayName ?? 'Friend'}</Title>
        <Typography variant="serif" className="text-on-night-muted mt-1">
          “{user?.tagline ?? 'Seeking the silence within.'}”
        </Typography>
      </View>

      {/* Journey stats */}
      <View className="flex-row items-center justify-between mt-lg mb-sm">
        <Title className="text-on-night" style={{ fontSize: 20 }}>
          Journey Stats
        </Title>
        <Label className="text-lotus-light tracking-wider">Overview</Label>
      </View>
      <View className="gap-gutter">
        <View className="flex-row gap-gutter">
          <StatCard icon="fire" value={String(stats?.dayStreak ?? 0)} label="Day Streak" />
          <StatCard icon="book-open-outline" value={String(stats?.journalEntries ?? 0)} label="Journal Entries" />
        </View>
        <View className="flex-row gap-gutter">
          <StatCard icon="microphone-outline" value={String(stats?.conversations ?? 0)} label="Conversations" />
          <StatCard icon="star-four-points-outline" value={String(stats?.savedVerses ?? 0)} label="Saved Verses" />
        </View>
      </View>

      {/* Settings */}
      <Title className="text-on-night mt-lg mb-2" style={{ fontSize: 20 }}>
        Settings
      </Title>
      <GlassCard className="py-1">
        <SettingRow icon="web" title="Languages" subtitle={LANGUAGE_META[language].name} />
        <SettingRow icon="account-voice" title="Voice" subtitle={`${user?.preferences.voice ?? 'Serene'} Whispers (AI)`} />
        <SettingRow
          icon="bell-outline"
          title="Notifications"
          subtitle={`Daily reminders at ${user?.preferences.dailyReminderTime ?? '7:00 AM'}`}
          right={
            <View className="w-11 h-6 rounded-full p-0.5 justify-center" style={{ backgroundColor: palette.lotus }}>
              <View className="w-5 h-5 rounded-full bg-white self-end" />
            </View>
          }
        />
        <SettingRow icon="shield-check-outline" title="Privacy" subtitle="Manage your data sharing" />
        <View className="h-px bg-white/10 my-1" />
        <SettingRow icon="download-outline" title="Data Export" subtitle="GDPR: download all your data" onPress={exportData} />
        <SettingRow icon="delete-outline" title="Delete Account" danger onPress={confirmDelete} />
      </GlassCard>

      {/* Upgrade */}
      <GlassCard className="items-center mt-lg gap-sm py-lg">
        <Title className="text-on-night text-center">Deepen Your Practice</Title>
        <Body className="text-center">Unlock infinite sessions and expert-led journeys.</Body>
        <View className="w-full mt-2">
          <Button label="Upgrade to Ananta Pro" variant="light" onPress={() => {}} />
        </View>
      </GlassCard>

      <Pressable className="mt-md" onPress={signOut}>
        <Caption className="text-center text-on-night-faint">Sign out</Caption>
      </Pressable>
    </Screen>
  );
}
