import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app.constants';

export type ThemeMode = 'light' | 'dark';
export type AppLanguage = 'en' | 'bn';

interface ConfigState {
  themeMode: ThemeMode;
  language: AppLanguage;
  toggleThemeMode: () => void;
  setLanguage: (language: AppLanguage) => void;
}

/** App-wide user preferences, persisted in localStorage. */
export const useConfigStore = create<ConfigState>()(
  persist(
    (set) => ({
      themeMode: 'light',
      language: 'en',
      toggleThemeMode: () =>
        set((state) => ({ themeMode: state.themeMode === 'light' ? 'dark' : 'light' })),
      setLanguage: (language) => set({ language }),
    }),
    { name: STORAGE_KEYS.config }
  )
);
