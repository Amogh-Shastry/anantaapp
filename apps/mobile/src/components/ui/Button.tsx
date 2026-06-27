import React from 'react';
import { ActivityIndicator, Pressable, View, type PressableProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { Typography } from './Typography';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'gold' | 'ghost' | 'light';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: Variant;
  loading?: boolean;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

const CONTAINER: Record<Variant, string> = {
  // Solid midnight blue
  primary: 'bg-night-700',
  // Soft gold CTA
  gold: 'bg-gold',
  // Glass ghost — transparent with subtle border + blur feel
  ghost: 'bg-white/5 border border-white/15',
  // Light pill used on the dawn (welcome/onboarding) screens
  light: 'bg-night',
};

const TEXT: Record<Variant, string> = {
  primary: 'text-on-night',
  gold: 'text-night',
  ghost: 'text-on-night',
  light: 'text-ivory',
};

/**
 * Pill-shaped button — "maximizes the feeling of friendliness". Gives gentle
 * haptic feedback on native and shows a calm spinner while loading.
 */
export function Button({
  label,
  variant = 'primary',
  loading = false,
  iconRight,
  fullWidth = true,
  disabled,
  onPress,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={(e) => {
        if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.(e);
      }}
      className={cn(
        'rounded-full px-md py-4 items-center justify-center active:opacity-80',
        CONTAINER[variant],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'gold' || variant === 'light' ? '#020617' : '#f1f1f0'} />
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          <Typography variant="label" className={cn('tracking-wide normal-case', TEXT[variant])}>
            {label}
          </Typography>
          {iconRight}
        </View>
      )}
    </Pressable>
  );
}
