import React, { useCallback, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { Message } from '@ananta/types';
import { Body, Caption, Chip, GlassCard, Headline, Icon, Screen, Typography } from '../../components/ui';
import { useMessages, useSendMessage } from '../../data/hooks';
import { useI18n } from '../../providers/I18nProvider';
import { palette } from '../../theme/tokens';
import { useTabBarHeight } from '../../navigation/BottomTabBar';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const SUGGESTIONS = ["I'm anxious", 'Relationship problems', 'Career confusion'];

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  if (isUser) {
    return (
      <View className="items-end my-2">
        <View className="max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-3" style={{ backgroundColor: palette.lotus }}>
          <Body className="text-on-night">{message.content}</Body>
        </View>
      </View>
    );
  }
  return (
    <View className="items-start my-2">
      <GlassCard className="max-w-[88%] rounded-2xl rounded-tl-sm border-l border-l-gold/30">
        <Body className="text-on-night leading-relaxed">{message.content}</Body>
        {message.structured?.scripture?.[0] ? (
          <Caption className="text-gold/70 mt-2">— {message.structured.scripture[0].reference}</Caption>
        ) : null}
      </GlassCard>
    </View>
  );
}

export function ChatScreen() {
  const navigation = useNavigation<Nav>();
  const { strings } = useI18n();
  const [conversationId, setConversationId] = useState<string | null>('conv_1');
  const { data: messages = [] } = useMessages(conversationId);
  const send = useSendMessage();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<Message>>(null);
  // Reserve space so the input clears the absolute glass tab bar.
  const tabBarHeight = useTabBarHeight();

  const submit = useCallback(
    async (text: string) => {
      const value = text.trim();
      if (!value || send.isPending) return;
      setDraft('');
      const res = await send.mutateAsync({ conversationId, text: value, wantsAudio: false });
      setConversationId(res.conversationId);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    },
    [conversationId, send],
  );

  const empty = messages.length === 0;

  return (
    <Screen edges={['top']} contentContainerStyle={{ paddingHorizontal: 0 }}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-margin-mobile py-2">
        <Pressable onPress={() => navigation.goBack()}>
          <Icon name="chevron-left" size={26} color={palette.onNight} />
        </Pressable>
        <Typography variant="title" className="text-on-night" style={{ fontSize: 20 }}>
          Ananta
        </Typography>
        <View className="w-8 h-8 rounded-full overflow-hidden bg-gold/30" />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16, flexGrow: 1 }}
          ListHeaderComponent={
            empty ? (
              <View className="items-center py-lg">
                <View className="w-12 h-12 rounded-full bg-white/5 items-center justify-center mb-md">
                  <Icon name="star-four-points-outline" size={22} color={palette.gold} />
                </View>
                <Headline className="text-center text-on-night">{strings.chat.headline}</Headline>
                <Body className="text-center mt-2 max-w-[280px]">{strings.chat.subtitle}</Body>
              </View>
            ) : null
          }
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        />

        {/* Suggestions */}
        <View className="flex-row flex-wrap gap-2 px-margin-mobile pb-2">
          {SUGGESTIONS.map((s) => (
            <Chip key={s} label={s} onPress={() => submit(s)} />
          ))}
        </View>

        {/* Mic + input */}
        <View className="items-center mb-2">
          <Pressable
            onPress={() => navigation.navigate('Voice', conversationId ? { conversationId } : {})}
            className="w-14 h-14 rounded-full items-center justify-center"
            style={{ backgroundColor: palette.gold }}
          >
            <Icon name="microphone" size={26} color={palette.night} />
          </Pressable>
        </View>

        <View
          className="flex-row items-center gap-2 px-margin-mobile"
          style={{ paddingBottom: tabBarHeight + 8 }}
        >
          <View className="flex-1 flex-row items-center rounded-full bg-white/5 border border-white/10 px-4 py-1">
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={strings.chat.inputPlaceholder}
              placeholderTextColor={palette.onNightFaint}
              className="flex-1 font-body text-body-md text-on-night py-3"
              onSubmitEditing={() => submit(draft)}
              returnKeyType="send"
            />
            <Pressable onPress={() => submit(draft)} disabled={send.isPending} className="pl-2">
              <Icon name="send" size={22} color={send.isPending ? palette.onNightFaint : palette.gold} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
