/**
 * Design tokens in TS form, for places that can't use Tailwind classes:
 * gradients, Skia shaders, navigation theming, status bar, etc.
 * Source of truth mirrors `tailwind.config.js` and stitch `DESIGN.md`.
 */
export const palette = {
  night: '#020617',
  night800: '#0b1220',
  night700: '#131b2e',
  night600: '#1c2740',
  gold: '#D4AF37',
  goldDim: '#9c8230',
  lotus: '#5b598c',
  lotusLight: '#c7c3fe',
  lotusFixed: '#dae2fd',
  ivory: '#f9f9f8',
  ivoryDim: '#dadad9',
  onNight: '#f1f1f0',
  onNightMuted: 'rgba(241,241,240,0.60)',
  onNightFaint: 'rgba(241,241,240,0.40)',
  ink: '#1a1c1c',
  error: '#ba1a1a',
} as const;

/** "Lotus gradient" — temple-lighting depth from midnight to faint violet. */
export const gradients = {
  night: ['#020617', '#0b1220', '#131b2e'] as const,
  lotus: ['#131b2e', '#1c2740', '#5b598c'] as const,
  dawn: ['#fdf6ec', '#f3ead6', '#dec29a'] as const,
  gold: ['#f5d76e', '#D4AF37', '#9c8230'] as const,
} as const;

export const radius = {
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const spacing = {
  xs: 4,
  base: 8,
  sm: 12,
  gutter: 16,
  marginMobile: 20,
  md: 24,
  lg: 40,
  xl: 64,
} as const;

export const fonts = {
  display: 'PlayfairDisplay_700Bold',
  headline: 'PlayfairDisplay_600SemiBold',
  title: 'PlayfairDisplay_500Medium',
  serifItalic: 'PlayfairDisplay_500Medium_Italic',
  body: 'Quicksand_400Regular',
  bodyMedium: 'Quicksand_500Medium',
  bodySemibold: 'Quicksand_600SemiBold',
} as const;

export type Palette = typeof palette;
