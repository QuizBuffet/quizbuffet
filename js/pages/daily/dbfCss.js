// Injects the Daily Buffet styles once (frame and bar, the sheet, the question page, the front
// page and the late edition, phones); the page stylesheet carries nothing for them.
import { DBF_FRAME_CSS } from './dbfFrameCss.js';
import { DBF_PLAY_CSS } from './dbfPlayCss.js';
import { DBF_PAGE_CSS } from './dbfPageCss.js';

export function dbfCss() {
  if (document.getElementById('dbf-css')) return;
  const style = document.createElement('style');
  style.id = 'dbf-css';
  style.textContent = DBF_FRAME_CSS + DBF_PLAY_CSS + DBF_PAGE_CSS;
  document.head.appendChild(style);
}
