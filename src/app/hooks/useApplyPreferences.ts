import { useEffect } from 'react';
import i18n from '@/i18n/i18n';
import { useConfigStore } from '@/state/store/config/config.store';

/** Syncs stored preferences to external systems: the <html> element and i18next. */
export function useApplyPreferences() {
  const themeMode = useConfigStore((state) => state.themeMode);
  const language = useConfigStore((state) => state.language);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', themeMode === 'dark');
  }, [themeMode]);

  useEffect(() => {
    document.documentElement.lang = language;
    void i18n.changeLanguage(language);
  }, [language]);
}
