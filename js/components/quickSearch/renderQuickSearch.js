// Bottom quick-search bar: a fixed row with the go-to-bottom button, a search pill and the
// back-to-top button. Matching results open in a sheet above the pill; Enter opens the
// highlighted exam, arrows move the highlight, Escape closes. Rendered from app.js's idle
// callback (after renderBackToTop, whose two buttons it moves into its round slots).
import { t } from '../../i18n/t.js';
import { quickSearchResultsHTML } from './quickSearchResultsHTML.js';
import { syncQuickSearch } from './syncQuickSearch.js';

export function renderQuickSearch() {
  let dock = document.getElementById('qs-dock');
  if (dock) {
    // Already on the page: refresh the labels (the UI language may have changed).
    dock.querySelector('.qs-form').setAttribute('aria-label', t('search.label'));
    const input = dock.querySelector('.qs-input');
    input.placeholder = t('search.placeholder');
    input.setAttribute('aria-label', t('search.label'));
    syncQuickSearch();
    return;
  }
  dock = document.createElement('div');
  dock.id = 'qs-dock';
  dock.className = 'qs-dock qs-off';
  dock.innerHTML = `
    <span class="qs-slot qs-slot-l"></span>
    <form class="qs-form" role="search" aria-label="${t('search.label')}" autocomplete="off">
      <div class="qs-sheet" id="qs-sheet" hidden></div>
      <svg class="qs-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 3a7 7 0 015.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z"/></svg>
      <input class="qs-input" type="search" enterkeyhint="go" placeholder="${t('search.placeholder')}" aria-label="${t('search.label')}" aria-controls="qs-sheet" aria-autocomplete="list">
    </form>
    <span class="qs-slot qs-slot-r"></span>`;
  document.body.appendChild(dock);
  const down = document.getElementById('go-to-bottom');
  const up = document.getElementById('back-to-top');
  if (down) dock.querySelector('.qs-slot-l').appendChild(down);
  if (up) dock.querySelector('.qs-slot-r').appendChild(up);

  const form = dock.querySelector('.qs-form');
  const input = dock.querySelector('.qs-input');
  const sheet = dock.querySelector('.qs-sheet');
  const hits = () => [...sheet.querySelectorAll('.qs-hit')];
  const close = () => { sheet.hidden = true; input.setAttribute('aria-expanded', 'false'); };
  const show = () => {
    sheet.innerHTML = quickSearchResultsHTML(input.value);
    sheet.hidden = !sheet.innerHTML;
    input.setAttribute('aria-expanded', String(!sheet.hidden));
  };
  const move = step => {
    const list = hits();
    if (!list.length) return;
    const i = list.findIndex(a => a.classList.contains('qs-active'));
    const next = list[(i + step + list.length) % list.length];
    list.forEach(a => { a.classList.toggle('qs-active', a === next); a.parentElement.setAttribute('aria-selected', String(a === next)); });
    next.scrollIntoView({ block: 'nearest' });
  };

  input.addEventListener('input', show);
  input.addEventListener('focus', () => { if (input.value.trim()) show(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Escape') { close(); input.blur(); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const target = sheet.querySelector('.qs-active') || hits()[0];
    if (target) target.click();
  });
  // A result was chosen (app.js routes the click): reset the bar.
  sheet.addEventListener('click', e => {
    if (!e.target.closest('.qs-hit')) return;
    input.value = '';
    close();
    input.blur();
  });
  document.addEventListener('click', e => { if (!dock.contains(e.target)) close(); });

  // Re-check on every route change (app.js sets body[data-page]) and when the consent banner closes.
  new MutationObserver(syncQuickSearch).observe(document.body, { attributes: true, attributeFilter: ['data-page'], childList: true });
  syncQuickSearch();
}
