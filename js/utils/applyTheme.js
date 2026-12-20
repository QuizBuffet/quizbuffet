// Theme helpers. A stored choice (qb_theme 'light' or 'dark') wins; with none the site follows the
// system setting (prefers-color-scheme), the same rule as the inline <head> script on every page.
import { setThemeAttr } from './setThemeAttr.js';

export function getTheme() {
  const s = localStorage.getItem('qb_theme');
  if (s === 'dark' || s === 'light') return s;
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(t) {
  setThemeAttr(t);
  localStorage.setItem('qb_theme', t);
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  return next;
}
