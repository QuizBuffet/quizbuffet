import { trackEvent } from '../../analytics/trackEvent.js';
import { reducedMotion } from '../../utils/reducedMotion.js';
import { onOtherSide } from './onOtherSide.js';
import { setSide } from './setSide.js';
import { swallow } from './swallow.js';
import { unswallow } from './unswallow.js';

const EMERGE_MS = 700;
let started = false;

// Wires every [data-side-to] link (nav switch, hub back link): sends side_switched, remembers the
// side, and (unless reduced motion is on) opens a black hole that swallows the page before going
// to the other side, where the new page spins out of the dark.
export function initSideSwitch() {
  if (started) return;
  started = true;
  if (onOtherSide()) setSide('other');
  addEventListener('pageshow', unswallow);
  try {
    if (sessionStorage.getItem('qb_side_flip') && !reducedMotion()) {
      document.documentElement.classList.add('side-bh-in');
      setTimeout(() => document.documentElement.classList.remove('side-bh-in'), EMERGE_MS);
    }
    sessionStorage.removeItem('qb_side_flip');
  } catch {}
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-side-to]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const to = a.dataset.sideTo;
    trackEvent('side_switched', { to });
    setSide(to);
    if (reducedMotion() || document.documentElement.classList.contains('side-bh-out')) return;
    e.preventDefault();
    e.stopPropagation();
    try { sessionStorage.setItem('qb_side_flip', '1'); } catch {}
    const r = a.getBoundingClientRect();
    swallow(r.left + r.width / 2, r.top + r.height / 2).then(() => location.assign(a.href));
  }, true);
}
