import React from 'react';
import { View, ScrollView, type ViewStyle, type StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { gradients } from '../../theme/tokens';
import { cn } from '../../lib/cn';

type Tone = 'night' | 'dawn';

interface ScreenProps {
  children: React.ReactNode;
  /** Background tone: dark "night" (default) or light "dawn" (welcome/onboarding). */
  tone?: Tone;
  scroll?: boolean;
  /** Extra classes for the content container. */
  className?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  edges?: Edge[];
}

/**
 * Page shell that paints the "Lotus gradient" background and respects safe
 * areas. Negative space is content — children get generous default padding.
 */
export function Screen({
  children,
  tone = 'night',
  scroll = false,
  className,
  contentContainerStyle,
  edges = ['top', 'bottom'],
}: ScreenProps) {
  const colors = tone === 'night' ? gradients.night : gradients.dawn;

  const content = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[{ paddingHorizontal: 20, paddingBottom: 40 }, contentContainerStyle]}
      className={cn(className)}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1, paddingHorizontal: 20 }, contentContainerStyle]} className={cn(className)}>
      {children}
    </View>
  );

  return (
    <LinearGradient colors={colors} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={edges}>
        {content}
      </SafeAreaView>
    </LinearGradient>
  );
}
