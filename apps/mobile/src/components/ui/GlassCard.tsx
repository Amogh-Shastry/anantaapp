import React from 'react';
import { Platform, View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { cn } from '../../lib/cn';

interface GlassCardProps extends ViewProps {
  className?: string;
  /** Adds the gold left-accent used on "Today's Reflection". */
  accent?: boolean;
  intensity?: number;
}

/**
 * Glassmorphic surface — the core depth primitive of the design system.
 * Semi-transparent layer + backdrop blur so the lotus gradient bleeds through.
 * Falls back to a translucent fill where blur is unsupported.
 */
export function GlassCard({
  children,
  className,
  accent = false,
  intensity = 24,
  style,
  ...rest
}: GlassCardProps) {
  const base = cn(
    'rounded-lg overflow-hidden border border-white/10 bg-white/5 p-md',
    accent && 'border-l-4 border-l-gold/50',
    className,
  );

  // expo-blur is unreliable on Android/web; use a translucent fill there.
  if (Platform.OS === 'ios') {
    return (
      <View className={base} style={style} {...rest}>
        <BlurView intensity={intensity} tint="dark" style={StyleSheet.absoluteFill} />
        {children}
      </View>
    );
  }

  return (
    <View className={cn(base, 'bg-white/[0.06]')} style={style} {...rest}>
      {children}
    </View>
  );
}
