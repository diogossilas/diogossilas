import { useState, useEffect } from 'react';
import type { PaletteColorKey, ThemePreferences, UserProfile } from '../types';
import { APP_CONFIG, DEFAULT_THEME_PREFERENCES } from '../config';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Aluno DS',
  email: '',
  address: '',
  bio: '',
  avatarUrl: '',
};

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(APP_CONFIG.profileStorageKey);
    if (saved) {
      try {
        return { ...DEFAULT_PROFILE, ...(JSON.parse(saved) as Partial<UserProfile>) };
      } catch {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [themePrefs, setThemePrefs] = useState<ThemePreferences>(() => {
    const saved = localStorage.getItem(APP_CONFIG.themeStorageKey);
    if (saved) {
      try {
        return {
          ...DEFAULT_THEME_PREFERENCES,
          ...(JSON.parse(saved) as Partial<ThemePreferences>),
        };
      } catch {
        return DEFAULT_THEME_PREFERENCES;
      }
    }
    return DEFAULT_THEME_PREFERENCES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(APP_CONFIG.profileStorageKey, JSON.stringify(profile));
    } catch {
      // Ignora erro caso o limite do localStorage seja atingido
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(APP_CONFIG.themeStorageKey, JSON.stringify(themePrefs));
  }, [themePrefs]);

  const updateProfile = (next: UserProfile) => {
    setProfile(next);
  };

  const setTitleColor = (color: PaletteColorKey) => {
    setThemePrefs((prev) => ({ ...prev, titleColor: color }));
  };

  const setCourseColor = (color: PaletteColorKey) => {
    setThemePrefs((prev) => ({ ...prev, courseColor: color }));
  };

  return {
    profile,
    updateProfile,
    themePrefs,
    setTitleColor,
    setCourseColor,
  };
}
