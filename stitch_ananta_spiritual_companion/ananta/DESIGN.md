---
name: Ananta
colors:
  surface: '#f9f9f8'
  surface-dim: '#dadad9'
  surface-bright: '#f9f9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f3'
  surface-container: '#eeeeed'
  surface-container-high: '#e8e8e7'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#45464d'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1f0'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#5b598c'
  on-secondary: '#ffffff'
  secondary-container: '#c7c3fe'
  on-secondary-container: '#514f81'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#e3dfff'
  secondary-fixed-dim: '#c4c1fb'
  on-secondary-fixed: '#181445'
  on-secondary-fixed-variant: '#444173'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#f9f9f8'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  title-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Quicksand
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Quicksand
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Quicksand
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Quicksand
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 120px
---

## Brand & Style

The design system is rooted in the concept of "Infinite Peace." It bridges high-end modern minimalism with a soulful, spiritual core. The target audience seeks a sanctuary from digital noise—an app that feels like entering a quiet temple at dawn.

The style is **Ethereal Minimalism**. It utilizes heavy whitespace to provide mental breathing room, combined with **Glassmorphism** to represent the layers of consciousness. The interface feels light, floating, and sacred without relying on traditional religious iconography. Every interaction should feel intentional and compassionate, evoking an emotional response of safety and timelessness.

## Colors

The palette is anchored in the transition from night to dawn. 

- **Primary & Secondary:** Deep indigos and midnight blues provide a grounded, vast foundation.
- **Accent:** Soft Gold is used sparingly for highlights, symbols of enlightenment, and primary calls to action. It should feel like a distant, warm glow rather than a metallic shine.
- **Backgrounds:** The default state uses Warm Ivory to prevent eye strain and feel more organic than pure white. 
- **Gradients:** Use "Lotus Gradients"—subtle radial blends between Deep Indigo and a faint, desaturated violet to simulate depth and temple lighting.

## Typography

This design system uses a high-contrast typographic pairing to balance authority with gentleness.

- **Headlines:** Playfair Display provides a literary, timeless, and sophisticated feel. It should be used for titles of meditations, sutras, and section headers.
- **Body & Labels:** Quicksand’s rounded terminals offer a soft, approachable, and friendly tone that makes long-form spiritual content easy to digest.
- **Hierarchy:** Maintain generous tracking in labels for clarity and tight tracking in large display headers to maintain a "premium editorial" look.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** with an emphasis on "Negative Space as Content." 

- **Breathing Room:** Avoid crowding elements. Use `lg` (40px) or `xl` (64px) spacing between major sections to encourage a feeling of calm.
- **Grid:** A 12-column grid for desktop and a 4-column grid for mobile. Elements should often be centered with wide margins to create a focused, "altar-like" symmetry.
- **Adaptation:** On mobile, margins should be generous (20px) to ensure the UI doesn't feel cramped. On desktop, content width is capped to 800px for reading comfort.

## Elevation & Depth

Depth is created through **Glassmorphism** rather than traditional drop shadows.

- **Surfaces:** Use semi-transparent layers (Warm Ivory at 60% opacity) with a `20px` to `40px` backdrop blur. This allows background gradients to bleed through softly.
- **Lighting:** Instead of shadows, use "Subtle Glows"—a very soft outer glow in the Accent color (Soft Gold) at 10% opacity for active or "enlightened" states.
- **Tonal Layers:** Use subtle inner borders (1px white at 20% opacity) on glass cards to define edges against complex backgrounds.

## Shapes

The shape language is organic and soft, avoiding sharp angles that create visual tension.

- **Corners:** Containers and cards use a `1rem` (16px) radius to feel like smooth river stones.
- **Buttons:** Use a `pill-shaped` (full-round) geometry to maximize the feeling of friendliness and approachability.
- **Icons:** Use thin-stroke (1.5pt) linear icons with rounded caps and joins.

## Components

- **Buttons:** Primary buttons should be Solid Midnight Blue or Soft Gold with white or navy text. Secondary buttons should be "Glass Ghost" buttons—transparent with a subtle border and backdrop blur.
- **Cards:** Meditation or lesson cards use the glassmorphic style. Background images should have a `0.4` opacity Midnight Blue overlay to ensure text legibility.
- **Chips/Tags:** Used for "Moods" or "Themes." These should be pill-shaped with a soft Warm Ivory fill and 1px Deep Indigo border.
- **Progress Indicators:** For meditation timing, use thin, circular rings in Soft Gold. Avoid chunky bars.
- **Inputs:** Minimalist bottom-border only or very light glass containers. Focus state is a subtle Soft Gold underline.
- **Spiritual Extras:** Include a "Zen Mode" toggle that hides all navigation and labels, leaving only the primary content and a breathing guide.