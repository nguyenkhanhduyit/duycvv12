import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { buildLocalizedPath, parsePathname } from '../../i18n/localePaths.js';
import { getSyncedLocale, setSyncedLocale } from '../../utils/localeSync.js';

/** Sync locale from URL prefix on load / navigation. */
export function LocaleBootstrap() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { locale } = parsePathname(pathname);
    if (locale !== getSyncedLocale()) {
      setSyncedLocale(locale);
    }
  }, [pathname]);

  return null;
}

/** Keep URL prefix aligned when locale changes (e.g. language switcher). */
export function LocaleUrlSync() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onLocaleChange = (e) => {
      const nextLocale = e.detail;
      const { pathWithoutLocale } = parsePathname(pathname);
      const target = buildLocalizedPath(pathWithoutLocale, nextLocale);
      const current = `${pathname}${search}${hash}`;
      const desired = `${target}${search}${hash}`;
      if (current !== desired) {
        navigate(desired, { replace: true });
      }
    };

    window.addEventListener('app-locale-change', onLocaleChange);
    return () => window.removeEventListener('app-locale-change', onLocaleChange);
  }, [pathname, search, hash, navigate]);

  return null;
}
