// The Tap it key: a press shorter than MORSE.TAP_DASH_MS is a dot, longer a dash, with the tone
// while it is held. Works with a finger, a mouse, and the space bar (bindMc passes key presses).
import { MORSE } from '../../data/morse.js';
import { keyTone } from './keyTone.js';
import { tapSent } from './tapSent.js';

export function bindKey(ctx) {
  let downAt = 0;
  const down = () => {
    const key = ctx.root.querySelector('#mc-key');
    if (!key || key.disabled || downAt) return;
    downAt = performance.now();
    key.classList.add('mc-down');
    keyTone(true);
  };
  const up = () => {
    if (!downAt) return;
    const ms = performance.now() - downAt;
    downAt = 0;
    keyTone(false);
    ctx.root.querySelector('#mc-key')?.classList.remove('mc-down');
    tapSent(ctx, ms < MORSE.TAP_DASH_MS ? '.' : '-');
  };
  ctx.root.addEventListener('pointerdown', e => {
    if (!e.target.closest('#mc-key') || e.button > 0) return;
    e.preventDefault();
    e.target.closest('#mc-key').setPointerCapture?.(e.pointerId);
    down();
  });
  for (const ev of ['pointerup', 'pointercancel']) ctx.root.addEventListener(ev, up);
  ctx.root.addEventListener('contextmenu', e => { if (e.target.closest('#mc-key')) e.preventDefault(); });
  return { down, up };
}
