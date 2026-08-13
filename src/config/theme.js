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
    dark: '#ffffff1A',
    darkMuted: '#ffffff99',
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

export const RATING_GOLD = colors.rating.gold;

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

  // Footer
  footer: {
    background: colors.gray[100],
    text: colors.gray[800],
    textMuted: colors.gray[600],
    link: colors.gray[600],
    linkHover: colors.gray[900],
    border: colors.gray[200],
  },

  // Admin panel surfaces
  admin: {
    background: colors.gray[50],
    surface: colors.white,
    text: colors.gray[900],
    textMuted: colors.gray[600],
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
    background: colors.gray[900],
    text: colors.gray[50],
    link: colors.primary[400],
    linkHover: colors.primary[300],
    border: colors.gray[700],
  },

  // Footer
  footer: {
    background: colors.gray[900],
    text: colors.gray[200],
    textMuted: colors.gray[400],
    link: colors.gray[400],
    linkHover: colors.gray[50],
    border: colors.gray[700],
  },

  // Admin panel surfaces
  admin: {
    background: colors.gray[900],
    surface: colors.gray[800],
    text: colors.gray[50],
    textMuted: colors.gray[400],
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
 * Semantic design tokens — paired light/dark values for every UI role.
 * Use in components as: `bg-sem-page dark:bg-sem-page-dark`, etc.
 * Intentional pure-black CTAs (bg-black) are excluded — leave those unchanged.
 */
export const semanticTokens = {
  surface: {
    page: { light: lightTheme.background.primary, dark: darkTheme.background.primary },
    card: { light: lightTheme.surface.primary, dark: darkTheme.surface.primary },
    elevated: { light: lightTheme.background.secondary, dark: darkTheme.background.secondary },
    nav: { light: lightTheme.navbar.background, dark: darkTheme.navbar.background },
    footer: { light: lightTheme.footer.background, dark: darkTheme.footer.background },
    admin: { light: lightTheme.admin.surface, dark: darkTheme.admin.surface },
    adminPage: { light: lightTheme.admin.background, dark: darkTheme.admin.background },
    input: { light: lightTheme.input.background, dark: darkTheme.input.background },
    hover: { light: lightTheme.surface.hover, dark: darkTheme.surface.hover },
  },
  text: {
    heading: { light: lightTheme.text.primary, dark: darkTheme.text.primary },
    body: { light: lightTheme.text.secondary, dark: darkTheme.text.secondary },
    muted: { light: lightTheme.text.tertiary, dark: darkTheme.text.tertiary },
    subtle: { light: lightTheme.text.muted, dark: darkTheme.text.muted },
    link: { light: lightTheme.navbar.link, dark: darkTheme.navbar.link },
    linkHover: { light: lightTheme.navbar.linkHover, dark: darkTheme.navbar.linkHover },
    inverse: { light: lightTheme.text.inverse, dark: darkTheme.text.inverse },
    nav: { light: lightTheme.navbar.text, dark: darkTheme.navbar.text },
    footer: { light: lightTheme.footer.text, dark: darkTheme.footer.text },
    footerMuted: { light: lightTheme.footer.textMuted, dark: darkTheme.footer.textMuted },
    admin: { light: lightTheme.admin.text, dark: darkTheme.admin.text },
    adminMuted: { light: lightTheme.admin.textMuted, dark: darkTheme.admin.textMuted },
    input: { light: lightTheme.input.text, dark: darkTheme.input.text },
    placeholder: { light: lightTheme.input.placeholder, dark: darkTheme.input.placeholder },
  },
  border: {
    default: { light: lightTheme.border.primary, dark: darkTheme.border.primary },
    strong: { light: lightTheme.border.secondary, dark: darkTheme.border.secondary },
    subtle: { light: colors.borderSubtle.DEFAULT, dark: colors.borderSubtle.dark },
    subtleMuted: { light: colors.borderSubtle.muted, dark: colors.borderSubtle.darkMuted },
    input: { light: lightTheme.input.border, dark: darkTheme.input.border },
    nav: { light: lightTheme.navbar.border, dark: darkTheme.navbar.border },
    footer: { light: lightTheme.footer.border, dark: darkTheme.footer.border },
    admin: { light: lightTheme.admin.border, dark: darkTheme.admin.border },
    focus: { light: lightTheme.input.borderFocus, dark: darkTheme.input.borderFocus },
  },
  interactive: {
    primary: { light: lightTheme.button.primary, dark: darkTheme.button.primary },
    primaryHover: { light: lightTheme.button.primaryHover, dark: darkTheme.button.primaryHover },
    primaryActive: { light: lightTheme.button.primaryActive, dark: darkTheme.button.primaryActive },
    secondary: { light: lightTheme.button.secondary, dark: darkTheme.button.secondary },
    secondaryHover: { light: lightTheme.button.secondaryHover, dark: darkTheme.button.secondaryHover },
    secondaryActive: { light: lightTheme.button.secondaryActive, dark: darkTheme.button.secondaryActive },
    secondaryText: { light: lightTheme.button.text, dark: darkTheme.button.text },
    focusRing: { light: colors.primary[500], dark: colors.primary[500] },
  },
  status: {
    success: { light: colors.success.main, dark: colors.success.main },
    successBg: { light: colors.success.light, dark: colors.success.dark },
    error: { light: colors.error.main, dark: colors.error.main },
    errorBg: { light: colors.error.light, dark: colors.error.dark },
    warning: { light: colors.warning.main, dark: colors.warning.main },
    warningBg: { light: colors.warning.light, dark: colors.warning.dark },
    info: { light: colors.info.main, dark: colors.info.main },
    infoBg: { light: colors.info.light, dark: colors.info.dark },
  },
};

/**
 * Flatten semantic tokens into Tailwind color keys.
 * Produces `sem-{group}-{name}` (light) and `sem-{group}-{name}-dark` pairs.
 */
export const buildSemanticTailwindColors = () => {
  const flat = {};

  const walk = (group, entries) => {
    Object.entries(entries).forEach(([name, pair]) => {
      const key = `sem-${group}-${name}`;
      flat[key] = pair.light;
      flat[`${key}-dark`] = pair.dark;
    });
  };

  walk('surface', semanticTokens.surface);
  walk('text', semanticTokens.text);
  walk('border', semanticTokens.border);
  walk('interactive', semanticTokens.interactive);
  walk('status', semanticTokens.status);

  return flat;
};

/**
 * Reference map for Part 2 migration — common class combinations per role.
 * Intentional bg-black elements are intentionally omitted.
 */
export const semanticClassReference = {
  page: 'bg-sem-surface-page dark:bg-sem-surface-page-dark text-sem-text-body dark:text-sem-text-body-dark',
  card: 'bg-sem-surface-card dark:bg-sem-surface-card-dark border-sem-border-default dark:border-sem-border-default-dark',
  nav: 'bg-sem-surface-nav dark:bg-sem-surface-nav-dark text-sem-text-nav dark:text-sem-text-nav-dark',
  footer: 'bg-sem-surface-footer dark:bg-sem-surface-footer-dark text-sem-text-footer dark:text-sem-text-footer-dark',
  heading: 'text-sem-text-heading dark:text-sem-text-heading-dark',
  body: 'text-sem-text-body dark:text-sem-text-body-dark',
  muted: 'text-sem-text-muted dark:text-sem-text-muted-dark',
  link: 'text-sem-text-link dark:text-sem-text-link-dark hover:text-sem-text-linkHover dark:hover:text-sem-text-linkHover-dark',
  input: 'bg-sem-surface-input dark:bg-sem-surface-input-dark border-sem-border-input dark:border-sem-border-input-dark text-sem-text-input dark:text-sem-text-input-dark placeholder:text-sem-text-placeholder dark:placeholder:text-sem-text-placeholder-dark',
  primaryButton: 'bg-sem-interactive-primary dark:bg-sem-interactive-primary-dark hover:bg-sem-interactive-primaryHover dark:hover:bg-sem-interactive-primaryHover-dark',
  adminSurface: 'bg-sem-surface-admin dark:bg-sem-surface-admin-dark text-sem-text-admin dark:text-sem-text-admin-dark',
  adminInput:
    'bg-sem-surface-input dark:bg-sem-surface-input-dark border border-sem-border-input dark:border-sem-border-input-dark text-sem-text-input dark:text-sem-text-input-dark placeholder:text-sem-text-placeholder dark:placeholder:text-sem-text-placeholder-dark rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500',
  adminCard:
    'bg-sem-surface-card dark:bg-sem-surface-card-dark border border-sem-border-default dark:border-sem-border-default-dark rounded-lg shadow-md',
  adminCardHeader: 'border-b border-sem-border-default dark:border-sem-border-default-dark',
  adminSecondaryButton:
    'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors',
  adminTableRow:
    'border-b border-sem-border-default dark:border-sem-border-default-dark hover:bg-gray-50 dark:hover:bg-gray-800/50',
  adminTableHeader: 'text-sem-text-muted dark:text-sem-text-muted-dark',
  adminStatTile: 'bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300',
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
