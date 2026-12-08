import { LanguageCode, LanguageOption, TranslationBundle } from '../../types/app';
import { elTranslations } from './el';
import { ptPTTranslations } from './ptPT';
import { plTranslations } from './pl';
import { trTranslations } from './tr';
import { enTranslations } from './en';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'el',
    nativeName: 'Ελληνικά',
    flag: '🇬🇷',
    shortCode: 'EL',
    welcomePrompt: 'Επίλεξε Ελληνικά',
  },
  {
    code: 'pt-PT',
    nativeName: 'Português (Portugal)',
    flag: '🇵🇹',
    shortCode: 'PT',
    welcomePrompt: 'Escolhe Português',
  },
  {
    code: 'pl',
    nativeName: 'Polski',
    flag: '🇵🇱',
    shortCode: 'PL',
    welcomePrompt: 'Wybierz Polski',
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    shortCode: 'TR',
    welcomePrompt: 'Türkçe seç',
  },
  {
    code: 'en',
    nativeName: 'English',
    flag: '🇬🇧',
    shortCode: 'EN',
    welcomePrompt: 'Choose English',
  },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  el: elTranslations,
  'pt-PT': ptPTTranslations,
  pl: plTranslations,
  tr: trTranslations,
  en: enTranslations,
};
