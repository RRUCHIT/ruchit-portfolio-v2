import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export const ACCENT_PRESETS = {
  'royal-blue': { label: 'Royal Blue', primary: '#2563EB', secondary: '#38BDF8' },
  indigo: { label: 'Indigo', primary: '#4F46E5', secondary: '#818CF8' },
  emerald: { label: 'Emerald', primary: '#059669', secondary: '#34D399' },
  violet: { label: 'Violet', primary: '#7C3AED', secondary: '#A78BFA' },
  slate: { label: 'Slate Pro', primary: '#0F172A', secondary: '#38BDF8' },
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [accent, setAccent] = useState({ primary: '#2563EB', secondary: '#38BDF8' });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', accent.primary);
    root.style.setProperty('--color-secondary', accent.secondary);
  }, [accent]);

  const applySettingsTheme = (settings) => {
    if (!settings) return;
    if (settings.primaryColor && settings.secondaryColor) {
      setAccent({ primary: settings.primaryColor, secondary: settings.secondaryColor });
    }
    if (!localStorage.getItem('theme') && typeof settings.defaultDarkMode === 'boolean') {
      setDarkMode(settings.defaultDarkMode);
    }
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode: () => setDarkMode((d) => !d), setDarkMode, accent, setAccent, applySettingsTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
