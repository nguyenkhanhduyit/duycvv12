import { useEffect, useRef } from 'react';
import AdminLocaleTabs from './AdminLocaleTabs.jsx';
import { useAdminLocale } from '../../hooks/useAdminLocale.js';

export default function SectionLocaleBar({ label = 'Ngôn ngữ nội dung section' }) {
  const { locale, setLocale } = useAdminLocale();
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleScroll = () => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const header = document.querySelector('.admin-header');
      const headerHeight = header?.offsetHeight || 0;
      // Sticky ngay dưới admin header. Khi bar chạm top headerHeight thì stuck.
      if (rect.top <= headerHeight + 4) {
        node.classList.add('section-locale-bar--stuck');
        node.style.setProperty('--locale-bar-top', `${headerHeight}px`);
      } else {
        node.classList.remove('section-locale-bar--stuck');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="section-locale-bar" ref={ref}>
      <div className="section-locale-bar__head">
        <span className="section-locale-label">{label}</span>
        <span className="section-locale-hint">Giao diện admin luôn tiếng Việt — tab này chỉ đổi nội dung hiển thị trên site.</span>
      </div>
      <AdminLocaleTabs locale={locale} onChange={setLocale} />
    </div>
  );
}
