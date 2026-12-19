// Adds the progress map's <style> once per page load.
import { progressMapCss } from './progressMapCss.js';

export function injectProgressMapCss() {
  if (document.getElementById('pm-css')) return;
  const style = document.createElement('style');
  style.id = 'pm-css';
  style.textContent = progressMapCss();
  document.head.appendChild(style);
}
