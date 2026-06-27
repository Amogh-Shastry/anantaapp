import React from 'react';
import { Pressable } from 'react-native';
import { Typography } from './Typography';
import { cn } from '../../lib/cn';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  className?: string;
}

/** Pill-shaped mood/theme chip with a soft gold selected state. */
export function Chip({ label, selected = false, onPress, className }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={cn(
        'px-4 py-2 rounded-full border',
        selected ? 'border-gold/60 bg-gold/10' : 'border-white/10',
        className,
      )}
    >
      <Typography
        variant="body"
        className={cn('text-sm normal-case', selected ? 'text-gold' : 'text-on-night-muted')}
      >
        {label}
      </Typography>
    </Pressable>
  );
}
