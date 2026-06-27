import React, { useEffect } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Display, Typography } from '../../components/ui';
import { palette } from '../../theme/tokens';

/**
 * Brand splash — a single warm flame inside concentric halos over warm ivory,
 * with the wordmark and "Ancient Wisdom. Modern Guidance." Mirrors the design.
 */
export function SplashScreen() {
  const glow = useSharedValue(0);

  useEffect(() => {
    glow.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [glow]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.25 + glow.value * 0.35,
    transform: [{ scale: 0.9 + glow.value * 0.2 }],
  }));

  return (
    <LinearGradient colors={['#fdfcf9', '#f7f3ec', '#f4eee2']} style={{ flex: 1 }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 }}>
        <View style={{ alignItems: 'center', justifyContent: 'center', height: 220 }}>
          <Animated.View
            style={[
              {
                position: 'absolute',
                width: 220,
                height: 220,
                borderRadius: 110,
                backgroundColor: 'rgba(244,200,108,0.35)',
              },
              haloStyle,
            ]}
          />
          {/* Flame / lotus drop */}
          <LinearGradient
            colors={['#f6c453', '#e9a020']}
            style={{ width: 56, height: 72, borderRadius: 28, transform: [{ rotate: '45deg' }] }}
          />
        </View>

        <Display className="text-ink mt-md" style={{ color: palette.ink }}>
          Ananta
        </Display>
        <Typography variant="serif" className="text-ink/70 text-center mt-2" style={{ color: 'rgba(26,28,28,0.6)' }}>
          Ancient Wisdom. Modern Guidance.
        </Typography>
        <Typography variant="label" className="text-ink/40 text-center mt-md tracking-[3px]">
          Silence is the first gate
        </Typography>
      </View>
    </LinearGradient>
  );
}
