import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { palette } from '../../theme/tokens';

/**
 * Thin-stroke linear icons (design system calls for 1.5pt rounded icons).
 * MaterialCommunityIcons gives us close equivalents to the Material Symbols
 * used in the source designs.
 */
export type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 24, color = palette.onNightMuted }: IconProps) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}
