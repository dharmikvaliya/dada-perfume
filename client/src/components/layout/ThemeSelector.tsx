import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Moon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z" />
    </svg>
  );
}

function Sun() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5" />
    </svg>
  );
}

const options = [
  { id: 'midnight', Icon: Moon },
  { id: 'ivory', Icon: Sun },
] as const;

type Theme = (typeof options)[number]['id'];

export function ThemeSelector() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'ivory' ? 'ivory' : 'midnight'
  );

  function choose(next: Theme) {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue('--color-canvas').trim();
    try {
      localStorage.setItem('dp_theme', next);
    } catch {
      // Visitors can still switch themes during this visit.
    }
  }

  return (
    <div className="theme-selector" role="group" aria-label={t('theme.label')}>
      {options.map(({ id, Icon }) => (
        <button key={id} type="button" title={t('theme.'+id)}
          aria-label={t('theme.'+id)} aria-pressed={theme === id}
          onClick={() => choose(id)}>
          <Icon />
        </button>
      ))}
    </div>
  );
}
