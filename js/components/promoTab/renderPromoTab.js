// Pull-out side tab on the right edge: a small vertical label that opens a drawer with links
// to the owner's sister sites (js/data/promoSites.js). Hover, tap, click or keyboard focus on
// the label pulls it out; a tap outside, Escape, the close button, or the pointer or focus
// leaving tucks it back. Once per browser session it slides out on its own for a few seconds
// (never with prefers-reduced-motion). Rendered from app.js's idle callback, hidden during a
// test (syncPromoTab.js). The only analytics event is promo_click, on a card click.
import { trackEvent } from '../../analytics/trackEvent.js';
import { promoTabHtml } from './promoTabHtml.js';
import { promoTabCss } from './promoTabCss.js';
import { syncPromoTab } from './syncPromoTab.js';

const PEEK_KEY = 'qb_promo_peek';
const PEEK_DELAY = 2500;
const PEEK_HOLD = 4000;

export function renderPromoTab() {
  let root = document.getElementById('promo-tab');
  if (root) {
    // Already on the page: redraw the text (the UI language may have changed), keep the state.
    root.innerHTML = promoTabHtml(root.classList.contains('promo-open'));
    syncPromoTab();
    return;
  }
  const style = document.createElement('style');
  style.textContent = promoTabCss();
  document.head.appendChild(style);

  root = document.createElement('aside');
  root.id = 'promo-tab';
  root.innerHTML = promoTabHtml(false);
  document.body.appendChild(root);

  let pinned = false; // opened by a tap or click: stays until closed on purpose
  let touched = false; // the visitor has used it: no automatic peek, no automatic tuck
  let leaveTimer = 0;
  let quiet = false; // focus is being handed back to the label after a close: do not reopen
  const isOpen = () => root.classList.contains('promo-open');
  const setOpen = open => {
    clearTimeout(leaveTimer);
    if (!open) pinned = false;
    root.classList.toggle('promo-open', open);
    root.querySelector('.promo-label').setAttribute('aria-expanded', String(open));
    root.querySelector('.promo-panel').toggleAttribute('inert', !open);
  };

  const tuck = refocus => {
    setOpen(false);
    if (!refocus) return;
    quiet = true;
    root.querySelector('.promo-label').focus({ preventScroll: true });
    quiet = false;
  };

  root.addEventListener('click', e => {
    touched = true;
    const link = e.target.closest('.promo-card');
    if (link) { trackEvent('promo_click', { site: link.dataset.site }); return; }
    if (e.target.closest('.promo-close')) { tuck(true); return; }
    if (!e.target.closest('.promo-label')) return;
    if (isOpen() && pinned) setOpen(false);
    else { setOpen(true); pinned = true; }
  });
  // Mouse only: a touch has no hover, its tap is handled by the click above.
  root.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !e.target.closest('.promo-slide')) return;
    touched = true;
    setOpen(true);
  });
  root.addEventListener('pointerout', e => {
    if (e.pointerType !== 'mouse' || pinned || e.relatedTarget?.closest?.('.promo-slide')) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => { if (!pinned && !root.contains(document.activeElement)) setOpen(false); }, 350);
  });
  root.addEventListener('focusin', () => { touched = true; if (!quiet && root.querySelector(':focus-visible')) setOpen(true); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget) && !pinned) setOpen(false); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !root.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) tuck(root.contains(document.activeElement));
  });

  // Re-check on every route change (app.js sets body[data-page]) and when the consent banner closes.
  new MutationObserver(() => { syncPromoTab(); if (root.hidden && isOpen()) setOpen(false); })
    .observe(document.body, { attributes: true, attributeFilter: ['data-page'], childList: true });
  syncPromoTab();

  // One automatic peek per browser session, so the label is noticed once and then stays out of the way.
  let peeked = true;
  try { peeked = sessionStorage.getItem(PEEK_KEY) === '1'; } catch (_) {}
  if (peeked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setTimeout(() => {
    if (touched || root.hidden || document.hidden) return;
    try { sessionStorage.setItem(PEEK_KEY, '1'); } catch (_) {}
    setOpen(true);
    setTimeout(() => { if (!touched) setOpen(false); }, PEEK_HOLD);
  }, PEEK_DELAY);
}
