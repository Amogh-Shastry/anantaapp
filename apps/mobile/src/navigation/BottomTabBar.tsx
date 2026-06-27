import React from 'react';
import { Platform, Pressable, View } from 'react-native';
import { BlurView } from 'expo-blur';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '../components/ui/Icon';
import { palette } from '../theme/tokens';

const ICONS: Record<string, IconName> = {
  Home: 'compass-outline',
  Wisdom: 'white-balance-sunny',
  Talk: 'microphone-outline',
  Journal: 'book-open-outline',
  Profile: 'account-outline',
};

// Tab bar geometry, kept in one place so screens can reserve matching space:
// paddingTop (12) + button (26px icon + 12px padding each side = 50) + paddingBottom.
const TAB_BAR_TOP_PAD = 12;
const TAB_BAR_BUTTON = 50;

/** True rendered height of the glass tab bar, including the bottom safe area. */
export function useTabBarHeight(): number {
  const insets = useSafeAreaInsets();
  return TAB_BAR_TOP_PAD + TAB_BAR_BUTTON + Math.max(insets.bottom, 12);
}

/**
 * Custom glassmorphic bottom navigation matching the designs: a blurred bar
 * with a centered, highlighted active item. Active tint is soft gold.
 */
export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
      <BlurView
        intensity={Platform.OS === 'ios' ? 40 : 0}
        tint="dark"
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, 12),
          paddingHorizontal: 20,
          backgroundColor: 'rgba(2,6,23,0.85)',
          borderTopWidth: 1,
          borderTopColor: 'rgba(255,255,255,0.08)',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        }}
      >
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={route.name}
              onPress={() => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
              }}
              style={{
                padding: 12,
                borderRadius: 9999,
                backgroundColor: focused ? 'rgba(212,175,55,0.12)' : 'transparent',
              }}
            >
              <Icon
                name={ICONS[route.name] ?? 'circle-outline'}
                size={26}
                color={focused ? palette.gold : palette.onNightFaint}
              />
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}
