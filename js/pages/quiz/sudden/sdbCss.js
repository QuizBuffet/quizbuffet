// Injects the Sudden Death scoreboard styles once (frame and bar, question screen, the rules,
// heart-saved and run-over screens); the page stylesheet carries nothing for them.
import { SDB_FRAME_CSS } from './sdbFrameCss.js';
import { SDB_PLAY_CSS } from './sdbPlayCss.js';
import { SDB_PAGE_CSS } from './sdbPageCss.js';

export function sdbCss() {
  if (document.getElementById('sdb-css')) return;
  const style = document.createElement('style');
  style.id = 'sdb-css';
  style.textContent = SDB_FRAME_CSS + SDB_PLAY_CSS + SDB_PAGE_CSS;
  document.head.appendChild(style);
}
