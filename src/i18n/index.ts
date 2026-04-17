/**
 * i18n configuration for NAVU
 *
 * 4 MVP languages: English, isiZulu, isiXhosa, Afrikaans
 * Phase 2 adds: Sesotho, Setswana
 *
 * Language selection:
 * 1. User-selected language in Settings (persisted in storage)
 * 2. Device language (if supported)
 * 3. English fallback
 *
 * IMPORTANT: All audio narration is in mother-tongue voices — not AI translation.
 * These translation files handle UI strings only. Content audio tracks are
 * language-specific files loaded by AudioPlayer and VideoPlayer.
 */

import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import en from './translations/en.json';
import zu from './translations/zu.json';
import xh from './translations/xh.json';
import af from './translations/af.json';

export const SUPPORTED_LANGUAGES = [
  {code: 'en', label: 'English'},
  {code: 'zu', label: 'isiZulu'},
  {code: 'xh', label: 'isiXhosa'},
  {code: 'af', label: 'Afrikaans'},
] as const;

export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

i18n.use(initReactI18next).init({
  resources: {
    en: {translation: en},
    zu: {translation: zu},
    xh: {translation: xh},
    af: {translation: af},
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
