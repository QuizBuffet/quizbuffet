// While no light/dark choice is stored, follow the system setting live (the phone switching to dark
// at sunset, for example). onChange runs after the page switched, so the nav button can update.
import { setThemeAttr } from './setThemeAttr.js';

let installed = false;
export function watchSystemTheme(onChange) {
  if (installed || !window.matchMedia) return;
  installed = true;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const on = () => {
    const s = localStorage.getItem('qb_theme');
    if (s === 'dark' || s === 'light') return;
    setThemeAttr(mq.matches ? 'dark' : 'light');
    onChange();
  };
  if (mq.addEventListener) mq.addEventListener('change', on);
  else if (mq.addListener) mq.addListener(on);
}
