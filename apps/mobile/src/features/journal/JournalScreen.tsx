import React, { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Body, Button, Caption, GlassCard, Icon, Label, Screen, Title, Typography } from '../../components/ui';
import { Icon as IconCmp, type IconName } from '../../components/ui/Icon';
import { useCreateJournalEntry } from '../../data/hooks';
import { palette } from '../../theme/tokens';
import type { Emotion } from '@ananta/types';

const MOODS: { id: Emotion; label: string; icon: IconName }[] = [
  { id: 'serene', label: 'Peaceful', icon: 'leaf' },
  { id: 'grateful', label: 'Grateful', icon: 'heart' },
  { id: 'seeking', label: 'Seeking', icon: 'lightbulb-on-outline' },
  { id: 'heavy', label: 'Stormy', icon: 'weather-cloudy' },
  { id: 'neutral', label: 'Still', icon: 'meditation' },
];

const PROMPT = 'What are you grateful for today?';

export function JournalScreen() {
  const create = useCreateJournalEntry();
  const [mood, setMood] = useState<Emotion>('grateful');
  const [text, setText] = useState('');
  const [encrypt, setEncrypt] = useState(false);
  const [saved, setSaved] = useState(false);

  const wordCount = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);

  const complete = async () => {
    if (!text.trim()) return;
    // Sensitive entries are end-to-end encrypted client-side before upload.
    await create.mutateAsync({ prompt: PROMPT, mood, body: text, encrypt });
    setSaved(true);
    setText('');
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Screen scroll contentContainerStyle={{ paddingTop: 12, paddingBottom: 130 }}>
      <View className="flex-row items-center justify-between py-2">
        <Title className="text-on-night" style={{ fontSize: 22 }}>
          Journal
        </Title>
        <Icon name="cog-outline" size={22} color={palette.onNight} />
      </View>

      <Label className="text-center tracking-[3px] mt-2 mb-md">HOW DO YOU FEEL?</Label>

      <View className="flex-row justify-between mb-md">
        {MOODS.map((m) => {
          const active = mood === m.id;
          return (
            <Pressable key={m.id} onPress={() => setMood(m.id)} className="items-center gap-1.5">
              <View
                className="w-14 h-14 rounded-full items-center justify-center"
                style={{ backgroundColor: active ? 'rgba(199,195,254,0.25)' : 'rgba(255,255,255,0.05)' }}
              >
                <IconCmp name={m.icon} size={22} color={active ? palette.lotusLight : palette.onNightMuted} />
              </View>
              <Caption className={active ? 'text-on-night' : 'text-on-night-faint'}>{m.label}</Caption>
            </Pressable>
          );
        })}
      </View>

      {/* Writing card */}
      <GlassCard className="gap-md min-h-[360px]">
        <View className="flex-row items-center justify-end gap-2">
          <Icon name="eye-off-outline" size={16} color={palette.onNightFaint} />
          <Caption>Zen Mode</Caption>
        </View>
        <Typography variant="serif" className="text-on-night text-2xl leading-9">
          “{PROMPT}”
        </Typography>

        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="The ink of the heart flows here…"
          placeholderTextColor={palette.onNightFaint}
          multiline
          textAlignVertical="top"
          className="font-serif-italic text-body-lg text-on-night italic min-h-[160px]"
          style={{ fontFamily: 'PlayfairDisplay_500Medium_Italic' }}
        />

        {/* Encryption toggle for sensitive entries */}
        <Pressable className="flex-row items-center gap-2" onPress={() => setEncrypt((v) => !v)}>
          <Icon name={encrypt ? 'lock' : 'lock-open-variant-outline'} size={16} color={encrypt ? palette.gold : palette.onNightFaint} />
          <Caption className={encrypt ? 'text-gold' : 'text-on-night-faint'}>
            {encrypt ? 'End-to-end encrypted' : 'Encrypt this entry'}
          </Caption>
        </Pressable>

        <View className="flex-row items-center justify-between mt-2">
          <Caption>
            {wordCount} words • {saved ? 'Saved just now' : create.isPending ? 'Saving…' : 'Draft'}
          </Caption>
          <View style={{ width: 160 }}>
            <Button label="Complete Entry" variant="light" loading={create.isPending} onPress={complete} />
          </View>
        </View>
      </GlassCard>

      <Body className="text-center mt-md">Your reflections are private and yours alone.</Body>
    </Screen>
  );
}
