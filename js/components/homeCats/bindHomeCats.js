import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { getHomeCats } from './getHomeCats.js';
import { saveHomeCats } from './saveHomeCats.js';
import { openArrangePanel } from './openArrangePanel.js';
import { syncFoldBtns } from './syncFoldBtns.js';
import { foldAll } from './foldAll.js';

let bound = false;

// One set of delegated listeners for the home list: section toggles, Collapse all / Expand all
// and the arrange panel.
// redraw() renders the cert list again after the order changed.
export function bindHomeCats(redraw) {
  if (bound) return;
  bound = true;
  const say = key => {
    const s = document.querySelector('#hcat-bar .hcat-status');
    if (s) s.textContent = t(key);
  };
  const closePanel = () => {
    openArrangePanel(false);
    const b = document.querySelector('.hcat-arrange');
    if (b) b.focus();
  };

  document.addEventListener('click', e => {
    const tog = e.target.closest('.hcat-toggle');
    if (tog) {
      const id = tog.dataset.hcat;
      const open = tog.getAttribute('aria-expanded') !== 'true';
      const cards = document.getElementById(tog.getAttribute('aria-controls'));
      tog.setAttribute('aria-expanded', String(open));
      if (cards) cards.hidden = !open;
      tog.closest('.cert-category').classList.toggle('hcat-closed', !open);
      const state = getHomeCats();
      state.collapsed = state.collapsed.filter(x => x !== id);
      if (!open) state.collapsed.push(id);
      saveHomeCats(state);
      syncFoldBtns();
      trackEvent('home_sections_changed', { action: open ? 'expand' : 'collapse', section: id });
      return;
    }
    const fold = e.target.closest('.hcat-fold');
    if (fold) { foldAll(fold.dataset.fold === 'collapse', redraw); return; }
    if (e.target.closest('.hcat-arrange')) {
      openArrangePanel(e.target.closest('.hcat-arrange').getAttribute('aria-expanded') !== 'true');
      return;
    }
    if (e.target.closest('.hcat-close')) { closePanel(); return; }
    if (e.target.closest('.hcat-reset')) {
      const state = getHomeCats();
      state.order = {};
      saveHomeCats(state);
      redraw();
      openArrangePanel(true);
      say('homeCats.resetDone');
      const r = document.querySelector('#hcat-panel .hcat-reset');
      if (r) r.focus();
      trackEvent('home_sections_changed', { action: 'reset' });
    }
  });

  document.addEventListener('submit', e => {
    const form = e.target.closest('.hcat-form');
    if (!form) return;
    e.preventDefault();
    const state = getHomeCats();
    state.order = {};
    form.querySelectorAll('select[data-cat]').forEach(s => {
      const n = parseInt(s.value, 10);
      if (n > 0) state.order[s.dataset.cat] = n;
    });
    saveHomeCats(state);
    redraw();
    closePanel();
    say('homeCats.saved');
    trackEvent('home_sections_changed', { action: 'arrange', numbered: Object.keys(state.order).length });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && e.target.closest && e.target.closest('#hcat-panel')) closePanel();
  });
}
