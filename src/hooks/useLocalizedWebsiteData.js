import { useMemo } from 'react';
import { localizeWebsiteData } from '../utils/localizeData.js';
import { useSiteLocale } from './useSiteLocale.js';
import { useWebsiteData } from './useWebsiteData.js';

export function useLocalizedWebsiteData() {
  const result = useWebsiteData();
  const { locale } = useSiteLocale();

  const data = useMemo(
    () => (result.data ? localizeWebsiteData(result.data, locale) : null),
    [result.data, locale]
  );

  return { ...result, data, locale, fromApi: result.fromApi };
}
