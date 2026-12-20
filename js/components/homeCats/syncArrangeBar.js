import { HOME_CATS_CSS } from './homeCatsCss.js';

// Keeps #hcat-bar (the arrange panel and its status line) right above #cert-list. It is empty and
// zero height until the visitor opens the panel, so adding it on the first list render moves
// nothing. cats: the live category names in default order, read by the panel when it opens;
// ids: every section id (live and coming soon), read by Collapse all / Expand all.
export function syncArrangeBar(cats, searching, ids = []) {
  if (!document.getElementById('hcat-css')) {
    const style = document.createElement('style');
    style.id = 'hcat-css';
    style.textContent = HOME_CATS_CSS;
    document.head.appendChild(style);
  }
  const list = document.getElementById('cert-list');
  if (!list) return;
  let bar = document.getElementById('hcat-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'hcat-bar';
    bar.innerHTML = '<div id="hcat-panel" hidden></div><p class="hcat-status" role="status"></p>';
    list.before(bar);
  }
  bar._cats = cats;
  bar._ids = ids;
  bar.hidden = searching;
}
