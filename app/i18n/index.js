import { ar } from './ar';
import { en } from './en';

export const DEFAULT_LANGUAGE = 'en';
export const SUPPORTED_LANGUAGES = ['en', 'ar'];
export const LANGUAGE_STORAGE_KEY = 'aq-language';

export const translations = {
  en,
  ar,
};

export function isValidLanguage(value) {
  return value === 'en' || value === 'ar';
}

export function getDirection(language) {
  return language === 'ar' ? 'rtl' : 'ltr';
}
