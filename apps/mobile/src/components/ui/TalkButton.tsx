import React, { useEffect } from 'react';
import { Platform, Pressable, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon } from './Icon';
import { Typography } from './Typography';
import { palette } from '../../theme/tokens';

interface TalkButtonProps {
  onPress?: () => void;
  size?: number;
  label?: string;
  /** When true the gold halo breathes (listening state). */
  active?: boolean;
}

/**
 * The central "Talk" affordance from the home dashboard — a glassy gold-rimmed
 * circle with a slow, breathing pulse ("pulse-gold"). Honors reduced motion by
 * simply not animating when `active` is false.
 */
export function TalkButton({ onPress, size = 192, label = 'Talk', active = true }: TalkButtonProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (active) {
      pulse.value = withRepeat(
        withTiming(1, { duration: 3000, easing: Easing.out(Easing.ease) }),
        -1,
        false,
      );
    } else {
      cancelAnimation(pulse);
      pulse.value = 0;
    }
    return () => cancelAnimation(pulse);
  }, [active, pulse]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.4 * (1 - pulse.value),
    transform: [{ scale: 1 + pulse.value * 0.35 }],
  }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: palette.gold,
          },
          haloStyle,
        ]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => {
          if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onPress?.();
        }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1,
          borderColor: 'rgba(212,175,55,0.3)',
          backgroundColor: 'rgba(255,255,255,0.05)',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        className="active:scale-95"
      >
        <Icon name="microphone" size={48} color={palette.gold} />
        <Typography variant="label" className="text-gold mt-2 tracking-[3px]">
          {label}
        </Typography>
      </Pressable>
    </View>
  );
}
