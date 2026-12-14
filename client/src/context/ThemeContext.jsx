import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export const ACCENT_PRESETS = {
  editorial: { label: 'Cobalt & Amber', primary: '#285D82', secondary: '#A85F2D', darkPrimary: '#91B9D4', darkSecondary: '#E1AA75' },
  'royal-blue': { label: 'Royal Blue', primary: '#2563EB', secondary: '#38BDF8', darkPrimary: '#93C5FD', darkSecondary: '#7DD3FC' },
  indigo: { label: 'Indigo', primary: '#4F46E5', secondary: '#818CF8', darkPrimary: '#A5B4FC', darkSecondary: '#C7D2FE' },
  emerald: { label: 'Emerald', primary: '#059669', secondary: '#34D399', darkPrimary: '#6EE7B7', darkSecondary: '#A7F3D0' },
  violet: { label: 'Violet', primary: '#7C3AED', secondary: '#A78BFA', darkPrimary: '#C4B5FD', darkSecondary: '#DDD6FE' },
  slate: { label: 'Slate Pro', primary: '#334155', secondary: '#64748B', darkPrimary: '#CBD5E1', darkSecondary: '#94A3B8' },
};

export const normalizeAccentSettings = (settings) => {
  const isPreviousDefault =
    (settings?.accentPreset === 'royal-blue' &&
      settings.primaryColor?.toUpperCase() === '#2563EB' &&
      settings.secondaryColor?.toUpperCase() === '#38BDF8') ||
    (settings?.accentPreset === 'indigo' &&
      settings.primaryColor?.toUpperCase() === '#4F46E5' &&
      settings.secondaryColor?.toUpperCase() === '#818CF8');

  if (isPreviousDefault) {
    const { primary, secondary } = ACCENT_PRESETS.editorial;
    return { ...settings, accentPreset: 'editorial', primaryColor: primary, secondaryColor: secondary };
  }
  return settings;
};

export const getAccentTheme = (settings) => {
  const normalized = normalizeAccentSettings(settings);
  const preset = ACCENT_PRESETS[normalized?.accentPreset] || ACCENT_PRESETS.editorial;
  return {
    ...preset,
    primary: normalized?.primaryColor || preset.primary,
    secondary: normalized?.secondaryColor || preset.secondary,
  };
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [accent, setAccent] = useState(ACCENT_PRESETS.editorial);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', darkMode ? accent.darkPrimary || accent.primary : accent.primary);
    root.style.setProperty('--color-secondary', darkMode ? accent.darkSecondary || accent.secondary : accent.secondary);
  }, [accent, darkMode]);

  const applySettingsTheme = (settings) => {
    if (!settings) return;
    setAccent(getAccentTheme(settings));
    const normalized = normalizeAccentSettings(settings);
    if (!localStorage.getItem('theme') && typeof normalized.defaultDarkMode === 'boolean') {
      setDarkMode(normalized.defaultDarkMode);
    }
  };

  const activeAccent = darkMode
    ? { ...accent, primary: accent.darkPrimary || accent.primary, secondary: accent.darkSecondary || accent.secondary }
    : accent;

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode: () => setDarkMode((d) => !d), setDarkMode, accent: activeAccent, setAccent, applySettingsTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
