/**
 * ThemeContext - Centralized Theme State Management
 * Handles light/dark mode switching and persistence
 */

import React, { createContext, useState, useCallback, useEffect } from 'react';

export const ThemeContext = createContext();

const THEME_STORAGE_KEY = 'theme-preference';
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState('system');
  const [effectiveTheme, setEffectiveTheme] = useState('light');
  const [mounted, setMounted] = useState(false);

  /**
   * Detect system theme preference
   */
  const getSystemTheme = useCallback(() => {
    if (typeof window === 'undefined') return THEMES.LIGHT;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? THEMES.DARK
      : THEMES.LIGHT;
  }, []);

  /**
   * Calculate effective theme (considering system preference)
   */
  const calculateEffectiveTheme = useCallback((selectedTheme) => {
    if (selectedTheme === THEMES.SYSTEM) {
      return getSystemTheme();
    }
    return selectedTheme;
  }, [getSystemTheme]);

  /**
   * Apply theme to DOM
   */
  const applyTheme = useCallback((themeToApply) => {
    const html = document.documentElement;
    if (themeToApply === THEMES.DARK) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, []);

  /**
   * Initialize theme on mount
   */
  useEffect(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const savedTheme = Object.values(THEMES).includes(saved) ? saved : THEMES.SYSTEM;
    setThemeState(savedTheme);
    const effective = calculateEffectiveTheme(savedTheme);
    setEffectiveTheme(effective);
    applyTheme(effective);
    setMounted(true);
  }, [calculateEffectiveTheme, applyTheme]);

  /**
   * Listen for system theme changes
   */
  useEffect(() => {
    if (theme !== THEMES.SYSTEM) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      const newEffective = e.matches ? THEMES.DARK : THEMES.LIGHT;
      setEffectiveTheme(newEffective);
      applyTheme(newEffective);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, applyTheme]);

  /**
   * Set theme and persist to localStorage
   */
  const setTheme = useCallback((newTheme) => {
    if (!Object.values(THEMES).includes(newTheme)) {
      console.warn(`Invalid theme: ${newTheme}. Using 'system' instead.`);
      newTheme = THEMES.SYSTEM;
    }

    setThemeState(newTheme);
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);

    const effective = calculateEffectiveTheme(newTheme);
    setEffectiveTheme(effective);
    applyTheme(effective);

    // Dispatch custom event for other components
    window.dispatchEvent(
      new CustomEvent('themeChange', { detail: { theme: newTheme, effective } })
    );
  }, [calculateEffectiveTheme, applyTheme]);

  /**
   * Toggle between light and dark
   */
  const toggleTheme = useCallback(() => {
    setTheme(effectiveTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK);
  }, [effectiveTheme, setTheme]);

  /**
   * Get theme value for CSS classes
   */
  const isDarkMode = effectiveTheme === THEMES.DARK;

  // Context value
  const value = {
    theme,
    effectiveTheme,
    isDarkMode,
    setTheme,
    toggleTheme,
    mounted,
    THEMES,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Hook to use ThemeContext
 */
export const useTheme = () => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
