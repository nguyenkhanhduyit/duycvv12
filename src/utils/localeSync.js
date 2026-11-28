import { getHtmlLang } from '../i18n/localeConfig.js';
import { SITE_LOCALES } from '../i18n/siteI18n.js';

export const LOCALE_EVENT = 'app-locale-change';
export const ADMIN_EDITING_LOCALE_EVENT = 'admin-editing-locale-change';

let volatileLocale = 'vi';

const ADMIN_EDITING_KEY = 'admin_editing_locale';

/** Ngôn ngữ hiển thị trên site (frontend). */
export function getSyncedLocale() {
  if (typeof window === 'undefined') return 'vi';
  let saved = volatileLocale;
  try { saved = localStorage.getItem('site_locale') || volatileLocale; } catch { /* storage unavailable */ }
  return SITE_LOCALES.includes(saved) ? saved : 'vi';
}

export function setSyncedLocale(locale) {
  if (!SITE_LOCALES.includes(locale)) return;
  volatileLocale = locale;
  try { localStorage.setItem('site_locale', locale); } catch { /* storage unavailable */ }
  document.documentElement.lang = getHtmlLang(locale);
  window.dispatchEvent(new CustomEvent(LOCALE_EVENT, { detail: locale }));
}

/** Ngôn ngữ nội dung đang chỉnh trong admin (tách khỏi site). */
export function getAdminEditingLocale() {
  if (typeof window === 'undefined') return 'vi';
  const saved = localStorage.getItem(ADMIN_EDITING_KEY) || localStorage.getItem('admin_locale') || 'vi';
  return SITE_LOCALES.includes(saved) ? saved : 'vi';
}

export function setAdminEditingLocale(locale) {
  if (!SITE_LOCALES.includes(locale)) return;
  const from = getAdminEditingLocale();
  if (from === locale) return;
  localStorage.setItem(ADMIN_EDITING_KEY, locale);
  window.dispatchEvent(
    new CustomEvent(ADMIN_EDITING_LOCALE_EVENT, { detail: { from, to: locale } })
  );
}
