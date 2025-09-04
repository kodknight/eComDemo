import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './translations/en.json';

i18n
  .use(LanguageDetector) // detect user language
  .use(initReactI18next)
  .init({ resources: {
      en: { translation: en }
    },
    fallbackLng: 'en',
    lng: 'en',
    supportedLngs: ['en'],
    // ns: ['common'],
    // defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
     detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;