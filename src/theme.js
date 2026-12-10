// Light, dark or auto (follow the computer). index.html applies the saved choice before the first paint.
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const KEY = 'one-app-theme';
const dark = window.matchMedia('(prefers-color-scheme: dark)');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const saved = () => {
  try { return localStorage.getItem(KEY) || 'auto'; } catch { return 'auto'; }
};

const isDark = (choice) => choice === 'dark' || (choice === 'auto' && dark.matches);

function apply(choice) {
  const on = isDark(choice);
  document.documentElement.dataset.theme = on ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', on ? '#140b1a' : '#ffffff');
}

export function useTheme() {
  const [choice, setChoice] = useState(saved);
  useEffect(() => {
    const follow = () => apply(choice);
    follow();
    try { localStorage.setItem(KEY, choice); } catch { /* Private browsing: the choice lasts until reload. */ }
    dark.addEventListener('change', follow);
    return () => dark.removeEventListener('change', follow);
  }, [choice]);

  /** Changes theme with a circle that grows from the button pressed, where the browser can. */
  const pick = (next, event) => {
    const html = document.documentElement;
    if (!document.startViewTransition || calm.matches || isDark(next) === (html.dataset.theme === 'dark')) {
      setChoice(next);
      return;
    }
    const box = event?.currentTarget?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : innerWidth - 40;
    const y = box ? box.top + box.height / 2 : 30;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    html.dataset.vt = 'theme';
    const t = document.startViewTransition(() => {
      apply(next);
      flushSync(() => setChoice(next));
    });
    t.ready.then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
    t.finished.finally(() => { if (html.dataset.vt === 'theme') delete html.dataset.vt; });
  };

  return { choice, setChoice: pick };
}
