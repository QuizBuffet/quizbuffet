import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { getHomeCats } from './getHomeCats.js';
import { saveHomeCats } from './saveHomeCats.js';
import { foldState } from './foldState.js';

// Collapses (collapse true) or opens every home section, live and coming soon, stores it in
// qb_home_cats (the key goes when nothing differs from the default), redraws the list (so the
// columns repack and every toggle gets its aria-expanded), then moves focus to the other button.
export function foldAll(collapse, redraw) {
  const state = getHomeCats();
  state.collapsed = collapse ? [...foldState().ids] : [];
  saveHomeCats(state);
  redraw();
  const s = document.querySelector('#hcat-bar .hcat-status');
  if (s) s.textContent = t(collapse ? 'homeCats.collapsedAll' : 'homeCats.expandedAll');
  const next = document.querySelector(`.hcat-fold[data-fold="${collapse ? 'expand' : 'collapse'}"]`);
  if (next) next.focus({ preventScroll: true });
  trackEvent('home_sections_changed', { action: collapse ? 'collapse_all' : 'expand_all' });
}
