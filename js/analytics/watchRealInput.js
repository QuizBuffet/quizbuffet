// Sends `real_input` once per browser tab session on the first trusted pointer, key, touch or wheel
// input, with the page's bot_flags and bot_score. Bots that only load a page never send it, so GA4
// can split sessions with and without it (see "Bot check" in CLAUDE.md). Installed once per page load.
import { botSignals } from './botSignals.js';
import { trackEvent } from './trackEvent.js';

const KEY = 'qb_real_input';
const EVENTS = ['pointerdown', 'keydown', 'touchstart', 'wheel'];
let installed = false;

export function watchRealInput() {
  if (installed) return;
  installed = true;
  try { if (sessionStorage.getItem(KEY)) return; } catch (_) { return; }
  const opts = { capture: true, passive: true };
  const onInput = (e) => {
    if (!e.isTrusted) return;
    EVENTS.forEach(t => window.removeEventListener(t, onInput, opts));
    try { sessionStorage.setItem(KEY, '1'); } catch (_) { /* private mode: still send once per load */ }
    trackEvent('real_input', botSignals());
  };
  EVENTS.forEach(t => window.addEventListener(t, onInput, opts));
}
