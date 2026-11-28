import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { bn } from '@/i18n/locales/bn';
import { en } from '@/i18n/locales/en';
import { useConfigStore } from '@/state/store/config/config.store';

// Static resources for now. When a backend exists, swap these for a loader (e.g. UILM).
void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    bn: { translation: bn },
  },
  lng: useConfigStore.getState().language,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
