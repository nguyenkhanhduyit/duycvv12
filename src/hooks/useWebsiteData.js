import { useEffect, useState } from 'react';
import { getCachedWebsiteData, isWebsiteDataFromApi, loadWebsiteData } from '../utils/dataService.js';

export function useWebsiteData() {
  const [data, setData] = useState(getCachedWebsiteData);
  const [loading, setLoading] = useState(() => !getCachedWebsiteData());
  const [error, setError] = useState(null);
  const [fromApi, setFromApi] = useState(isWebsiteDataFromApi);

  useEffect(() => {
    let cancelled = false;

    loadWebsiteData()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setFromApi(isWebsiteDataFromApi(result));
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error, fromApi };
}
