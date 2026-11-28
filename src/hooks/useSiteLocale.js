import { useCallback, useEffect, useState } from 'react';
import { getHtmlLang } from '../i18n/localeConfig.js';
import { SITE_LOCALES } from '../i18n/siteI18n.js';
import { getSyncedLocale, LOCALE_EVENT, setSyncedLocale } from '../utils/localeSync.js';

export function useSiteLocale() {
  const [locale, setLocaleState] = useState(getSyncedLocale);

  useEffect(() => {
    const onLocaleChange = (e) => setLocaleState(e.detail);
    window.addEventListener(LOCALE_EVENT, onLocaleChange);
    return () => window.removeEventListener(LOCALE_EVENT, onLocaleChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = getHtmlLang(locale);
  }, [locale]);

  const setLocale = useCallback((next) => {
    if (SITE_LOCALES.includes(next)) setSyncedLocale(next);
  }, []);

  return { locale, setLocale };
}
