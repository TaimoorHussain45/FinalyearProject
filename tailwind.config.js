import { colors, lightTheme, darkTheme, buildSemanticTailwindColors } from './src/config/theme.js';

const semanticColors = buildSemanticTailwindColors();

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./AdminPanel/**/*.{js,ts,jsx,tsx}",
  ],
  
  darkMode: 'class', // Enable dark mode with 'dark' class
  
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        // Primary color palette
        primary: colors.primary,
        
        // Secondary color palette
        secondary: colors.secondary,
        
        // Accent colors
        accent: colors.accent,
        
        // Status colors
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
        
        // Extended grays
        gray: colors.gray,

        // Subtle border/text tokens
        'border-subtle': colors.borderSubtle.DEFAULT,
        'border-subtle-muted': colors.borderSubtle.muted,
        'border-subtle-dark': colors.borderSubtle.dark,
        'border-subtle-muted-dark': colors.borderSubtle.darkMuted,

        // Semantic token pairs (light value + `-dark` suffix for dark: variants)
        ...semanticColors,
      },
      
      backgroundColor: {
        // Light theme defaults
        'light-bg-primary': lightTheme.background.primary,
        'light-bg-secondary': lightTheme.background.secondary,
        'light-bg-tertiary': lightTheme.background.tertiary,
        
        // Dark theme defaults
        'dark-bg-primary': darkTheme.background.primary,
        'dark-bg-secondary': darkTheme.background.secondary,
        'dark-bg-tertiary': darkTheme.background.tertiary,
      },
      
      textColor: {
        // Light theme text
        'light-text-primary': lightTheme.text.primary,
        'light-text-secondary': lightTheme.text.secondary,
        'light-text-tertiary': lightTheme.text.tertiary,
        
        // Dark theme text
        'dark-text-primary': darkTheme.text.primary,
        'dark-text-secondary': darkTheme.text.secondary,
        'dark-text-tertiary': darkTheme.text.tertiary,
      },
      
      borderColor: {
        // Light theme borders
        'light-border-primary': lightTheme.border.primary,
        'light-border-secondary': lightTheme.border.secondary,
        
        // Dark theme borders
        'dark-border-primary': darkTheme.border.primary,
        'dark-border-secondary': darkTheme.border.secondary,
      },
      
      boxShadow: {
        'light-sm': lightTheme.shadow.sm,
        'light-md': lightTheme.shadow.md,
        'light-lg': lightTheme.shadow.lg,
        'light-xl': lightTheme.shadow.xl,
        
        'dark-sm': darkTheme.shadow.sm,
        'dark-md': darkTheme.shadow.md,
        'dark-lg': darkTheme.shadow.lg,
        'dark-xl': darkTheme.shadow.xl,
      },
      
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
    },
  },
  
  plugins: [],
} 