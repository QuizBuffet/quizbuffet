// Pull-out Typing tab on the RIGHT edge, stacked under the "More from us" tab
// (placeRightStack.js): a vertical label that opens a drawer with links into Typing practice
// (/skills/typing/, its library and its key lessons) and, when there is one, the typing day streak on
// this device. Same mechanics as the other side tabs: hover, tap, click or keyboard focus opens
// it; a tap outside, Escape, the close button, or the pointer or focus leaving tucks it back;
// no automatic peek. Hidden on /skills/typing/ and by the shared side-UI rule. Event: typing_tab_click.
import { trackEvent } from '../../analytics/trackEvent.js';
import { flashDay } from '../../pages/quiz/flash/flashDay.js';
import { getTyping } from '../../pages/typing/getTyping.js';
import { typStreak } from '../../pages/typing/typStreak.js';
import { typingTabCss } from './typingTabCss.js';
import { typingTabHtml } from './typingTabHtml.js';
import { syncTypingTab } from './syncTypingTab.js';
import { placeRightStack } from './placeRightStack.js';

export function renderTypingTab() {
  let root = document.getElementById('typing-tab');
  const draw = () => {
    root.innerHTML = typingTabHtml(root.classList.contains('typt-open'), typStreak(getTyping(), flashDay()).n);
    syncTypingTab();
  };
  if (root) { draw(); return; } // language change: redraw, keep the state
  const style = document.createElement('style');
  style.textContent = typingTabCss();
  document.head.appendChild(style);

  root = document.createElement('aside');
  root.id = 'typing-tab';
  document.body.appendChild(root);

  let pinned = false; // opened by a tap or click: stays until closed on purpose
  let leaveTimer = 0;
  let quiet = false; // focus is being handed back to the label after a close: do not reopen
  const isOpen = () => root.classList.contains('typt-open');
  const setOpen = open => {
    clearTimeout(leaveTimer);
    if (!open) pinned = false;
    root.classList.toggle('typt-open', open);
    root.querySelector('.typt-label').setAttribute('aria-expanded', String(open));
    root.querySelector('.typt-panel').toggleAttribute('inert', !open);
  };
  const tuck = refocus => {
    setOpen(false);
    if (!refocus) return;
    quiet = true;
    root.querySelector('.typt-label').focus({ preventScroll: true });
    quiet = false;
  };

  root.addEventListener('click', e => {
    const link = e.target.closest('[data-link]');
    if (link) { trackEvent('typing_tab_click', { link: link.dataset.link }); setOpen(false); return; }
    if (e.target.closest('.typt-close')) { tuck(true); return; }
    if (!e.target.closest('.typt-label')) return;
    if (isOpen() && pinned) setOpen(false);
    else { setOpen(true); pinned = true; }
  });
  // Mouse only: a touch has no hover, its tap is handled by the click above.
  root.addEventListener('pointerover', e => {
    if (e.pointerType === 'mouse' && e.target.closest('.typt-slide')) setOpen(true);
  });
  root.addEventListener('pointerout', e => {
    if (e.pointerType !== 'mouse' || pinned || e.relatedTarget?.closest?.('.typt-slide')) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => { if (!pinned && !root.contains(document.activeElement)) setOpen(false); }, 350);
  });
  root.addEventListener('focusin', () => { if (!quiet && root.querySelector(':focus-visible')) setOpen(true); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget) && !pinned) setOpen(false); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !root.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) tuck(root.contains(document.activeElement));
  });
  addEventListener('resize', placeRightStack, { passive: true });
  document.fonts?.ready.then(placeRightStack);
  // Re-check on every route change (app.js sets body[data-page]) and when the consent banner
  // closes; the "More from us" tab hides and shows by the same rule.
  new MutationObserver(() => { syncTypingTab(); if (root.hidden && isOpen()) setOpen(false); })
    .observe(document.body, { attributes: true, attributeFilter: ['data-page'], childList: true });
  const promo = document.getElementById('promo-tab');
  if (promo) new MutationObserver(placeRightStack).observe(promo, { attributes: true, attributeFilter: ['hidden'] });
  draw();
}
