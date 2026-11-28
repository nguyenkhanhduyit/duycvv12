export default function FlagIcon({ locale, className = '' }) {
  const cls = `flag-icon ${className}`.trim();

  if (locale === 'en') {
    const stripes = [3.08, 9.23, 15.38, 21.54, 27.69, 33.85];
    const stars = [
      [4.5, 3.5], [9, 3.5], [13.5, 3.5], [18, 3.5],
      [6.75, 7], [11.25, 7], [15.75, 7],
      [4.5, 10.5], [9, 10.5], [13.5, 10.5], [18, 10.5],
      [6.75, 14], [11.25, 14], [15.75, 14],
      [4.5, 17.5], [9, 17.5], [13.5, 17.5], [18, 17.5],
    ];
    return (
      <svg className={cls} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
        <rect width="60" height="40" fill="#B22234" />
        {stripes.map((y) => (
          <rect key={y} y={y} width="60" height="3.08" fill="#fff" />
        ))}
        <rect width="24" height="21.54" fill="#3C3B6E" />
        {stars.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.05" fill="#fff" />
        ))}
      </svg>
    );
  }

  if (locale === 'zh') {
    return (
      <svg className={cls} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
        <rect width="60" height="40" fill="#DE2910" />
        <polygon fill="#FFDE00" points="12,8 13.8,13.2 19.4,13.2 14.8,16.6 16.6,22 12,18.6 7.4,22 9.2,16.6 4.6,13.2 10.2,13.2" />
        <circle cx="22" cy="6" r="1.2" fill="#FFDE00" />
        <circle cx="25" cy="9" r="1.2" fill="#FFDE00" />
        <circle cx="25" cy="13" r="1.2" fill="#FFDE00" />
        <circle cx="22" cy="16" r="1.2" fill="#FFDE00" />
      </svg>
    );
  }

  if (locale === 'ja') {
    return (
      <svg className={cls} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
        <rect width="60" height="40" fill="#fff" />
        <circle cx="30" cy="20" r="12" fill="#BC002D" />
      </svg>
    );
  }

  if (locale === 'ko') {
    return (
      <svg className={cls} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
        <rect width="60" height="40" fill="#fff" />
        <circle cx="30" cy="20" r="8" fill="#C60C30" />
        <path d="M30 12 A8 8 0 0 1 30 28 A4 4 0 0 0 30 20 A4 4 0 0 1 30 12" fill="#003478" />
        <g stroke="#000" strokeWidth="1.2">
          <g transform="translate(14,8)"><line x1="0" y1="0" x2="3" y2="3" /><line x1="3" y1="0" x2="0" y2="3" /></g>
          <g transform="translate(43,8)"><circle cx="1.5" cy="1.5" r="1.5" fill="#000" stroke="none" /></g>
          <g transform="translate(14,28)"><rect x="0" y="0" width="3" height="3" fill="#000" stroke="none" /></g>
          <g transform="translate(43,28)"><line x1="0" y1="1.5" x2="3" y2="1.5" /><line x1="1.5" y1="0" x2="1.5" y2="3" /></g>
        </g>
      </svg>
    );
  }

  return (
    <svg className={cls} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="40" fill="#DA251D" />
      <polygon
        fill="#FFEB3B"
        points="30,5 34.2,17.64 47.56,17.64 36.68,25.36 40.88,38 30,30.28 19.12,38 23.32,25.36 12.44,17.64 25.8,17.64"
      />
    </svg>
  );
}
