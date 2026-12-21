// Keys on a daily question, installed once: 1 to 4 or A to D pick the 1st to 4th box, Enter
// checks the pick. Enter or Space on a focused box picks it (the browser's own click), and Enter
// after Check is the shared quiz keyboard's #next-btn (initKeyboard.js runs first and marks the
// event handled). Typing in a box, the /daily/ chips and Report never pick or check.
const INDEX = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
let on = false;

export function dbfKeys() {
  if (on) return;
  on = true;
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.('input, textarea, select, dialog, [contenteditable], #dl-chips, .rq')) return;
    const check = document.getElementById('dbf-check');
    if (!check) return;
    if (e.key === 'Enter') {
      if (e.target.closest?.('button, a, summary') || check.disabled) return;
      e.preventDefault();
      check.click();
      return;
    }
    const i = INDEX[e.key.toLowerCase()];
    const box = i === undefined ? null : document.querySelectorAll('#dbf .dbf-opt')[i];
    if (box && !box.disabled) { e.preventDefault(); box.click(); }
  });
}
