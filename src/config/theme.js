/**
 * Centralized Color Tokens for Light and Dark Themes
 * Used in Tailwind CSS and component styling
 */

export const colors = {
  // Primary Colors
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c3d66',
  },

  // Secondary Colors
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },

  // Accent Colors
  accent: {
    purple: '#667eea',
    indigo: '#764ba2',
    pink: '#ec4899',
    rose: '#f43f5e',
  },

  // Success
  success: {
    light: '#d1fae5',
    main: '#10b981',
    dark: '#047857',
  },

  // Warning
  warning: {
    light: '#fef3c7',
    main: '#f59e0b',
    dark: '#d97706',
  },

  // Error
  error: {
    light: '#fee2e2',
    main: '#ef4444',
    dark: '#dc2626',
  },

  // Info
  info: {
    light: '#dbeafe',
    main: '#3b82f6',
    dark: '#1d4ed8',
  },

  // Neutral/Gray
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Black & White
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',

  // Subtle borders/text (black at 10% and 60% opacity)
  borderSubtle: {
    DEFAULT: '#0000001A',
    muted: '#00000099',
  },

  // Rating
  rating: {
    gold: '#FFC633',
  },
};

/**
 * Chart color palette for Recharts and other data visualizations
 */
export const chartColors = [
  '#8884d8',
  '#82ca9d',
  '#ffc658',
  '#0088FE',
  '#00C49F',
  '#FFBB28',
  '#FF8042',
];

/**
 * Light Theme Configuration
 */
export const lightTheme = {
  // Backgrounds
  background: {
    primary: colors.white,
    secondary: colors.gray[50],
    tertiary: colors.gray[100],
  },

  // Text Colors
  text: {
    primary: colors.gray[900],
    secondary: colors.gray[700],
    tertiary: colors.gray[600],
    muted: colors.gray[500],
    inverse: colors.white,
  },

  // Surface/Card Colors
  surface: {
    primary: colors.white,
    secondary: colors.gray[50],
    hover: colors.gray[100],
    active: colors.gray[200],
  },

  // Border Colors
  border: {
    primary: colors.gray[200],
    secondary: colors.gray[300],
    strong: colors.gray[400],
  },

  // Component-specific
  button: {
    primary: colors.primary[500],
    primaryHover: colors.primary[600],
    primaryActive: colors.primary[700],
    secondary: colors.gray[200],
    secondaryHover: colors.gray[300],
    secondaryActive: colors.gray[400],
    text: colors.gray[900],
    textHover: colors.gray[700],
  },

  // Input
  input: {
    background: colors.white,
    border: colors.gray[300],
    borderFocus: colors.primary[500],
    text: colors.gray[900],
    placeholder: colors.gray[500],
  },

  // Navigation
  navbar: {
    background: colors.white,
    text: colors.gray[900],
    link: colors.primary[600],
    linkHover: colors.primary[700],
    border: colors.gray[200],
  },

  // Sidebar
  sidebar: {
    background: colors.gray[50],
    text: colors.gray[900],
    activeBackground: colors.primary[100],
    activeText: colors.primary[700],
    border: colors.gray[200],
  },

  // Shadows
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },
};

/**
 * Dark Theme Configuration
 */
export const darkTheme = {
  // Backgrounds
  background: {
    primary: colors.gray[900],
    secondary: colors.gray[800],
    tertiary: colors.gray[700],
  },

  // Text Colors
  text: {
    primary: colors.gray[50],
    secondary: colors.gray[200],
    tertiary: colors.gray[400],
    muted: colors.gray[500],
    inverse: colors.gray[900],
  },

  // Surface/Card Colors
  surface: {
    primary: colors.gray[800],
    secondary: colors.gray[700],
    hover: colors.gray[600],
    active: colors.gray[500],
  },

  // Border Colors
  border: {
    primary: colors.gray[700],
    secondary: colors.gray[600],
    strong: colors.gray[500],
  },

  // Component-specific
  button: {
    primary: colors.primary[500],
    primaryHover: colors.primary[400],
    primaryActive: colors.primary[600],
    secondary: colors.gray[700],
    secondaryHover: colors.gray[600],
    secondaryActive: colors.gray[500],
    text: colors.gray[50],
    textHover: colors.gray[100],
  },

  // Input
  input: {
    background: colors.gray[800],
    border: colors.gray[700],
    borderFocus: colors.primary[500],
    text: colors.gray[50],
    placeholder: colors.gray[400],
  },

  // Navigation
  navbar: {
    background: colors.gray[800],
    text: colors.gray[50],
    link: colors.primary[400],
    linkHover: colors.primary[300],
    border: colors.gray[700],
  },

  // Sidebar
  sidebar: {
    background: colors.gray[800],
    text: colors.gray[50],
    activeBackground: colors.primary[900],
    activeText: colors.primary[300],
    border: colors.gray[700],
  },

  // Shadows
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.6)',
  },
};

/**
 * Utility to get current theme colors
 */
export const getThemeColors = (isDarkMode) => {
  return isDarkMode ? darkTheme : lightTheme;
};

/**
 * CSS Variables for themes
 * Can be used in CSS files with var(--color-primary, etc.)
 */
export const generateCSSVariables = (isDarkMode) => {
  const theme = getThemeColors(isDarkMode);
  const vars = {};

  Object.entries(theme).forEach(([key, value]) => {
    if (typeof value === 'object') {
      Object.entries(value).forEach(([subKey, subValue]) => {
        vars[`--color-${key}-${subKey}`] = subValue;
      });
    } else {
      vars[`--color-${key}`] = value;
    }
  });

  return vars;
};
