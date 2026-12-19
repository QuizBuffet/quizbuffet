// Adds the offline styles to the page once.
import { OFFLINE_CSS } from './offlineCss.js';

export function injectOfflineCss() {
  if (document.getElementById('qb-off-css')) return;
  const s = document.createElement('style');
  s.id = 'qb-off-css';
  s.textContent = OFFLINE_CSS;
  document.head.appendChild(s);
}
