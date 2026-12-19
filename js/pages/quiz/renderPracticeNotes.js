// The small notes under the practice quiz status line: the keyboard tip and the pace check. They
// sit in their own #practice-notes block after #quiz-meta (not inside it: #quiz-meta is a live
// region, and these should not be read out on every question). Empty html clears the block.
import { keyTipHtml } from './keyTipHtml.js';
import { paceLineHtml } from './paceLineHtml.js';
import { dismissKeyTip } from './dismissKeyTip.js';

export function renderPracticeNotes(sessionKey) {
  const meta = document.getElementById('quiz-meta');
  if (!meta) return;
  let box = document.getElementById('practice-notes');
  if (!box) {
    box = document.createElement('div');
    box.id = 'practice-notes';
    meta.after(box);
    box.addEventListener('click', e => {
      const which = e.target.closest?.('[data-hide]')?.dataset.hide;
      if (which === 'key') dismissKeyTip();
      if (which === 'pace') {
        try { localStorage.setItem('qb_pace_off', '1'); } catch (_) {}
        document.getElementById('pace-line')?.remove();
      }
    });
  }
  box.innerHTML = sessionKey ? keyTipHtml() + paceLineHtml(sessionKey) : '';
}
