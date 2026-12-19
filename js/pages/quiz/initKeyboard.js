// Keyboard shortcuts for quiz: 1-4 or A-D pick the 1st to 4th answer button as shown on screen
// (practice shuffles the choices, so the key follows the on-screen letter, not the answer id),
// Enter/Space to advance. Installed once per page, however many quiz screens call it.
import { dismissKeyTip } from './dismissKeyTip.js';

const keyIndex = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
let installed = false;

export function initKeyboard() {
  if (installed) return;
  installed = true;
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // Typing in a box (Quiz Party nickname, the daily test finder) or using the /daily/ test
    // chips or the "Report this question" (.rq) and "Ask a friend" (.af) controls never picks an
    // answer or presses Next.
    if (e.target.closest?.('input, textarea, select, [contenteditable], #dl-chips, .rq, .af, .practice-note')) return;
    const key = e.key.toLowerCase();

    if (key === 'enter' || key === ' ') {
      const next = document.getElementById('next-btn');
      if (next) { e.preventDefault(); dismissKeyTip(); next.click(); }
      return;
    }

    const i = keyIndex[key];
    if (i === undefined) return;
    const btn = document.querySelectorAll('.answer-btn')[i];
    if (btn && !btn.disabled) { dismissKeyTip(); btn.click(); }
  });
}
