# Design System — "Infinite Peace"

Derived from the Stitch `DESIGN.md` and the provided screens. The aesthetic is
**Ethereal Minimalism**: a quiet temple at dawn, heavy whitespace, glassmorphism,
and a soft-gold glow used sparingly.

## Palette (night → dawn)

| Token | Value | Use |
| --- | --- | --- |
| `night` | `#020617` | App background (deep midnight navy) |
| `night-700` | `#131b2e` | Indigo cards / verse panels |
| `gold` | `#D4AF37` | Accent — enlightenment, primary CTAs, active nav |
| `lotus` | `#5b598c` | Desaturated violet ("lotus gradient" partner) |
| `ivory` | `#f9f9f8` | Warm light surfaces (welcome / onboarding) |
| `on-night` | `#f1f1f0` | Primary text on dark |

Tokens live in [`tailwind.config.js`](../apps/mobile/tailwind.config.js) (NativeWind classes) and [`theme/tokens.ts`](../apps/mobile/src/theme/tokens.ts) (gradients, Skia, navigation theming).

## Typography

- **Playfair Display** — headlines, sutras, section titles (literary, timeless).
- **Quicksand** — body & labels (soft, rounded, approachable).

Loaded via `@expo-google-fonts/*` in [`useAppFonts`](../apps/mobile/src/theme/useAppFonts.ts).

## Components

| Component | Role |
| --- | --- |
| `Screen` | Page shell with the lotus gradient + safe areas (`night` / `dawn` tone) |
| `GlassCard` | Glassmorphic surface (blur on iOS, translucent fill elsewhere) |
| `Button` | Pill-shaped; `primary` / `gold` / `ghost` / `light` |
| `TalkButton` | The central breathing gold "Talk" affordance (Reanimated) |
| `ProgressRing` | Thin gold meditation ring (React Native Skia) |
| `Chip`, `TextField`, `Typography`, `Icon` | Supporting primitives |

## Screens

splash · welcome · onboarding (Your Journey Begins) · home dashboard · chat · voice (Listening) · daily wisdom · journal · meditation · profile/settings — each in `apps/mobile/src/features/<name>`.

## Theming decision

The hero screens (dashboard, chat, wisdom, meditation) are dark by design. For
cohesion the whole tabbed app uses the dark "night" theme (dark mode is also a
hard requirement), while the welcome and onboarding flows use the light "dawn"
tone exactly as in the provided designs. A `theme` preference (`light`/`dark`/`system`)
is modeled in user preferences for future light-mode support.

## Accessibility

- Buttons/chips expose `accessibilityRole` + state.
- `reducedMotion` preference is modeled to disable the breathing animations.
- Generous contrast (gold/ivory on deep navy) and large tap targets.
