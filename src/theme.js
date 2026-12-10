// Light, dark or auto (follow the computer). index.html applies the saved choice before the first paint.
import { useEffect, useState } from 'react';

const KEY = 'one-app-theme';
const dark = window.matchMedia('(prefers-color-scheme: dark)');

const saved = () => {
  try { return localStorage.getItem(KEY) || 'auto'; } catch { return 'auto'; }
};

export function useTheme() {
  const [choice, setChoice] = useState(saved);
  useEffect(() => {
    const apply = () => {
      const isDark = choice === 'dark' || (choice === 'auto' && dark.matches);
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', isDark ? '#140b1a' : '#ffffff');
    };
    apply();
    try { localStorage.setItem(KEY, choice); } catch { /* Private browsing: the choice lasts until reload. */ }
    dark.addEventListener('change', apply);
    return () => dark.removeEventListener('change', apply);
  }, [choice]);
  return { choice, setChoice };
}
