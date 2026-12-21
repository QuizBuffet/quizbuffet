// Sizes the text of each flashcard box marked data-fit (a card face's .flc-in, the intro and
// round-done screens): the largest text scale --flc-t between MIN and MAX at which the box's
// content fits its height, found by a short binary search. Short cards get big text, longer ones
// step down; MIN keeps text comfortable (the stem about 1.3rem, the explanation 1.1rem), and a
// card longer than that scrolls inside its own face (flc-more shows the fade at its bottom edge).
// The page and the game frame never scroll.
const MIN = 1;
const STEPS = 6;

function fitBox(el, max) {
  const fits = k => { el.style.setProperty('--flc-t', String(k)); return el.scrollHeight <= el.clientHeight + 1; };
  if (!el.clientHeight) return;
  if (!fits(max)) {
    let lo = MIN;
    let hi = max;
    if (fits(MIN)) {
      for (let i = 0; i < STEPS; i++) {
        const mid = (lo + hi) / 2;
        if (fits(mid)) lo = mid; else hi = mid;
      }
    }
    fits(Math.floor(lo * 100) / 100);
  }
  el.scrollTop = 0;
  el.classList.toggle('flc-more', el.scrollHeight > el.clientHeight + 1);
}

export function fitFlash(gs) {
  const root = gs?.box.querySelector('.flc');
  if (!root) return;
  const max = innerWidth >= 768 && innerHeight >= 700 ? 1.7 : 1.55;
  root.querySelectorAll('[data-fit]').forEach(el => fitBox(el, max));
}
