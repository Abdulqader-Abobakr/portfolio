import { translations } from '../i18n';

export const CONTACT_EMAIL = 'abdulqaderalshakliah@gmail.com';
export const WHATSAPP_NUMBER_RAW = '967772529882';
export const WHATSAPP_NUMBER_DISPLAY = '+967 772 529 882';
export const GITHUB_URL = 'https://github.com/Abdulqader-Abobakr';
export const GITHUB_HANDLE = 'github.com/Abdulqader-Abobakr';
export const CV_PATH = '/CV.pdf';

export const NAV_IDS = ['home', 'services', 'work', 'about', 'contact'];

export const siteContent = translations;

export function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}
