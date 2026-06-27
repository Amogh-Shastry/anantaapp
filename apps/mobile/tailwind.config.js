/** @type {import('tailwindcss').Config} */
// Ananta design tokens — "Infinite Peace": night-to-dawn palette, soft gold
// accent, ethereal minimalism. Mirrors stitch DESIGN.md + the dark screens.
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Night-to-dawn foundation
        night: {
          DEFAULT: '#020617', // deep midnight navy (app background)
          800: '#0b1220',
          700: '#131b2e', // primary-container / indigo
          600: '#1c2740',
        },
        ink: '#1a1c1c',
        // Soft Gold accent — "a distant, warm glow"
        gold: {
          DEFAULT: '#D4AF37',
          soft: 'rgba(212,175,55,0.20)',
          dim: '#9c8230',
        },
        // Desaturated violet ("lotus gradient" partner)
        lotus: {
          DEFAULT: '#5b598c',
          light: '#c7c3fe',
          fixed: '#dae2fd',
        },
        // Warm ivory (light surfaces, used on welcome/onboarding screens)
        ivory: {
          DEFAULT: '#f9f9f8',
          dim: '#dadad9',
        },
        // Semantic text on dark
        'on-night': '#f1f1f0',
        'on-night-muted': 'rgba(241,241,240,0.60)',
        'on-night-faint': 'rgba(241,241,240,0.40)',
        error: '#ba1a1a',
      },
      fontFamily: {
        // Playfair Display — headlines / sutras (literary, timeless)
        display: ['PlayfairDisplay_700Bold'],
        headline: ['PlayfairDisplay_600SemiBold'],
        title: ['PlayfairDisplay_500Medium'],
        'serif-italic': ['PlayfairDisplay_500Medium_Italic'],
        // Quicksand — body & labels (soft, approachable)
        body: ['Quicksand_400Regular'],
        'body-medium': ['Quicksand_500Medium'],
        'body-semibold': ['Quicksand_600SemiBold'],
        label: ['Quicksand_600SemiBold'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-1px' }],
        'headline-lg': ['32px', { lineHeight: '40px' }],
        'headline-mobile': ['28px', { lineHeight: '36px' }],
        'title-md': ['24px', { lineHeight: '32px' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'body-md': ['16px', { lineHeight: '24px' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.7px' }],
        caption: ['12px', { lineHeight: '16px' }],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      spacing: {
        xs: '4px',
        sm: '12px',
        base: '8px',
        md: '24px',
        lg: '40px',
        xl: '64px',
        gutter: '16px',
        'margin-mobile': '20px',
      },
    },
  },
  plugins: [],
};
