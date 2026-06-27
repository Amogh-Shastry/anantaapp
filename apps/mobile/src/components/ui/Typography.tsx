import React from 'react';
import { Text, type TextProps } from 'react-native';
import { cn } from '../../lib/cn';

type Variant = 'display' | 'headline' | 'title' | 'body' | 'bodyLg' | 'label' | 'caption' | 'serif';

const VARIANT_CLASSES: Record<Variant, string> = {
  display: 'font-display text-display-lg text-on-night',
  headline: 'font-headline text-headline-mobile text-on-night',
  title: 'font-title text-title-md text-on-night',
  serif: 'font-serif-italic text-title-md italic text-on-night',
  bodyLg: 'font-body text-body-lg text-on-night',
  body: 'font-body text-body-md text-on-night-muted',
  label: 'font-label text-label-md uppercase text-on-night-muted',
  caption: 'font-body-medium text-caption text-on-night-faint',
};

export interface TypographyProps extends TextProps {
  variant?: Variant;
  className?: string;
}

/**
 * Brand-aware text. Defaults follow the design system's high-contrast pairing:
 * Playfair Display for headings/sutras, Quicksand for body & labels.
 */
export function Typography({ variant = 'body', className, style, ...rest }: TypographyProps) {
  return <Text className={cn(VARIANT_CLASSES[variant], className)} style={style} {...rest} />;
}

export const Display = (p: TypographyProps) => <Typography variant="display" {...p} />;
export const Headline = (p: TypographyProps) => <Typography variant="headline" {...p} />;
export const Title = (p: TypographyProps) => <Typography variant="title" {...p} />;
export const Body = (p: TypographyProps) => <Typography variant="body" {...p} />;
export const Label = (p: TypographyProps) => <Typography variant="label" {...p} />;
export const Caption = (p: TypographyProps) => <Typography variant="caption" {...p} />;
