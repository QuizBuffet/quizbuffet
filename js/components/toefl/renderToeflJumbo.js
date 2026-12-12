// Fills the home page TOEFL banner when the page was reached by in-app navigation (the shell has
// an empty placeholder); on a first load the static index.html already carries it.
import { toeflJumboHtml } from './toeflJumboHtml.js';

export function renderToeflJumbo() {
  const el = document.getElementById('toefl-jumbo');
  if (!el || el.querySelector('.tf-title')) return;
  el.className = 'tf-jumbo';
  el.setAttribute('aria-label', 'TOEFL practice test');
  el.innerHTML = toeflJumboHtml();
}
