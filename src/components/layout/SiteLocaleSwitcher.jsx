import { useEffect, useRef, useState } from 'react';
import { tSite, SITE_LOCALES } from '../../i18n/siteI18n.js';
import { useSiteLocale } from '../../hooks/useSiteLocale.js';
import FlagIcon from '../common/FlagIcon.jsx';

export default function SiteLocaleSwitcher() {
  const { locale, setLocale } = useSiteLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const selectLocale = (next) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div className={`site-lang-switcher${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="site-lang-trigger"
        aria-label="Language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <FlagIcon locale={locale} />
        <span className="site-lang-label">{tSite(locale, `lang.${locale}`)}</span>
        <i className="fas fa-chevron-down site-lang-chevron" aria-hidden="true" />
      </button>

      {open ? (
        <ul className="site-lang-menu" role="listbox" aria-label="Language">
          {SITE_LOCALES.map((code) => (
            <li key={code} role="option" aria-selected={locale === code}>
              <button
                type="button"
                className={`site-lang-option${locale === code ? ' is-active' : ''}`}
                onClick={() => selectLocale(code)}
              >
                <FlagIcon locale={code} />
                <span>{tSite(locale, `lang.${code}`)}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
