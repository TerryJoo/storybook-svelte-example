import { borderRadius, boxShadow, breakpoints, colors, spacing, typography, zIndex } from '../src/lib/design-tokens.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    '../src/**/*.{html,js,svelte,ts}',
    '../src/lib/**/*.{html,js,svelte,ts}',
    '../src/stories/**/*.{html,js,svelte,ts}',
    '../src/**/*.stories.{js,ts,svelte}',
    './**/*.{html,js,svelte,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        neutral: colors.neutral,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        background: {
          primary: colors.background.primary,
          secondary: colors.background.secondary,
          tertiary: colors.background.tertiary,
        },
        text: {
          primary: colors.text.primary,
          secondary: colors.text.secondary,
          tertiary: colors.text.tertiary,
          inverse: colors.text.inverse,
          disabled: colors.text.disabled,
        },
      },
      fontFamily: typography.fontFamily,
      fontSize: typography.fontSize,
      fontWeight: typography.fontWeight,
      lineHeight: typography.lineHeight,
      letterSpacing: typography.letterSpacing,
      spacing,
      borderRadius,
      boxShadow,
      screens: breakpoints,
      zIndex,
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};