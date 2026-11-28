import { getLocaleLabel } from '../../i18n/localeConfig.js';
import { SITE_LOCALES } from '../../i18n/siteI18n.js';

export default function AdminLocaleTabs({ locale, onChange, className = '', locales = SITE_LOCALES }) {
  return (
    <div
      className={`admin-locale-tabs admin-locale-tabs--scroll ${className}`.trim()}
      role="tablist"
      aria-label="Ngôn ngữ chỉnh sửa"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          role="tab"
          aria-selected={locale === code}
          className={`admin-locale-tab${locale === code ? ' active' : ''}`}
          onClick={() => onChange(code)}
        >
          {getLocaleLabel(code)}
        </button>
      ))}
    </div>
  );
}
