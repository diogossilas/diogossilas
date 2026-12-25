import { useState, useEffect } from 'react';
import type { PaletteColorKey, ThemePreferences, UserProfile } from '../types';
import { APP_CONFIG, ASSETS, DEFAULT_THEME_PREFERENCES } from '../config';
import { readStorage, writeStorage } from '../services';

const LEGACY_DEFAULT_BIO =
  'Criador do Diogo Silas. Dedica-se ao estudo de empreendedorismo, Obsidian, engenharia aeroespacial, arquitetura e modelagem 3D, relações internacionais, inteligência artificial e astropolítica.';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Diogo Silas',
  email: 'contato.diogosilas@gmail.com',
  address: 'Brasil',
  bio: 'Diogo Silas criou a plataforma que leva seu nome para facilitar o estudo. Suas pesquisas de seleção de temas resultaram em um ambiente em que os cursos seguem uma progressão lógica.',
  avatarUrl: ASSETS.defaultAvatar,
};

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = readStorage<Partial<UserProfile> | null>(
      APP_CONFIG.profileStorageKey,
      null
    );
    if (!saved) return DEFAULT_PROFILE;
    const resolvedEmail =
      !saved.email || saved.email === 'contato@diogossilas.com'
        ? DEFAULT_PROFILE.email
        : saved.email;
    const resolvedBio =
      !saved.bio || saved.bio === LEGACY_DEFAULT_BIO
        ? DEFAULT_PROFILE.bio
        : saved.bio;
    return {
      ...DEFAULT_PROFILE,
      ...saved,
      email: resolvedEmail,
      bio: resolvedBio,
      avatarUrl:
        saved.avatarUrl !== undefined ? saved.avatarUrl : ASSETS.defaultAvatar,
    };
  });

  const [themePrefs, setThemePrefs] = useState<ThemePreferences>(() => {
    const saved = readStorage<Partial<ThemePreferences> | null>(
      APP_CONFIG.themeStorageKey,
      null
    );
    if (!saved) return DEFAULT_THEME_PREFERENCES;
    return {
      ...DEFAULT_THEME_PREFERENCES,
      ...saved,
    };
  });

  useEffect(() => {
    writeStorage(APP_CONFIG.profileStorageKey, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(APP_CONFIG.themeStorageKey, themePrefs);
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
