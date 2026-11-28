/** URL locale prefixes — vi has no prefix (default). */
export const PREFIXED_LOCALES = ['en', 'zh', 'ja', 'ko'];

export const ALL_LOCALES = ['vi', ...PREFIXED_LOCALES];

export function parsePathname(pathname) {
  const raw = pathname || '/';
  const path = raw.endsWith('/') && raw.length > 1 ? raw.replace(/\/$/, '') : raw;

  for (const loc of PREFIXED_LOCALES) {
    if (path === `/${loc}`) {
      return { locale: loc, pathWithoutLocale: '/' };
    }
    if (path.startsWith(`/${loc}/`)) {
      const rest = path.slice(loc.length + 1) || '/';
      return { locale: loc, pathWithoutLocale: rest.startsWith('/') ? rest : `/${rest}` };
    }
  }

  return { locale: 'vi', pathWithoutLocale: path || '/' };
}

export function buildLocalizedPath(pathWithoutLocale, locale = 'vi') {
  const inner = pathWithoutLocale || '/';
  const suffix = inner === '/' ? '' : inner;
  if (!locale || locale === 'vi') return suffix || '/';
  return `/${locale}${suffix}`;
}

export function isPublicHomePath(pathname) {
  const { pathWithoutLocale } = parsePathname(pathname);
  return pathWithoutLocale === '/';
}

export function buildHreflangAlternates(pathWithoutLocale, origin) {
  const base = (origin || '').replace(/\/$/, '');
  if (!base) return [];

  const links = ALL_LOCALES.map((locale) => ({
    hreflang: locale,
    href: `${base}${buildLocalizedPath(pathWithoutLocale, locale)}`,
  }));
  links.push({
    hreflang: 'x-default',
    href: `${base}${buildLocalizedPath(pathWithoutLocale, 'vi')}`,
  });
  return links;
}
