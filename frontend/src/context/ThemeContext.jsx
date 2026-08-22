import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();
const STORAGE_KEY = 'resolveiq-theme';

export function ThemeProvider({ children }) {
  const [themeMode, setThemeModeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      return saved || 'light';
    } catch (e) {
      return 'light';
    }
  });

  const [effectiveTheme, setEffectiveTheme] = useState('light');

  const applyTheme = (mode) => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    let isDark = false;

    if (mode === 'dark') {
      isDark = true;
    } else if (mode === 'light') {
      isDark = false;
    } else if (mode === 'system') {
      isDark = mediaQuery.matches;
    }

    const activeTheme = isDark ? 'dark' : 'light';
    setEffectiveTheme(activeTheme);

    const root = document.documentElement;
    root.setAttribute('data-theme', activeTheme);
    
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  };

  const setThemeMode = (newMode) => {
    setThemeModeState(newMode);
    try {
      localStorage.setItem(STORAGE_KEY, newMode);
      sessionStorage.setItem(STORAGE_KEY, newMode);
    } catch (e) {
      // Storage fallback
    }
    applyTheme(newMode);
  };

  useEffect(() => {
    applyTheme(themeMode);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if (themeMode === 'system') {
        applyTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode, effectiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
