// A short confetti burst over the winner screen: 40 small pieces, each with its own drift, spin,
// delay and colour, falling once (about 2.6 s) by CSS keyframes. Decorative only (aria-hidden,
// no pointer events) and never drawn with prefers-reduced-motion. Colours: the avatar hues
// (fixed exception, documented in CLAUDE.md; no text sits on them).
import { reducedMotion } from '../../../utils/reducedMotion.js';

export function partyConfettiHtml() {
  if (reducedMotion()) return '';
  let bits = '';
  for (let i = 0; i < 40; i++) {
    const x = Math.round(Math.random() * 100);
    const dx = Math.round(Math.random() * 140 - 70);
    const rot = Math.round(Math.random() * 900 - 450);
    const d = Math.round(Math.random() * 600);
    bits += `<i style="--x:${x}%;--dx:${dx}px;--rot:${rot}deg;--d:${d}ms;--h:${(i * 47) % 360}"></i>`;
  }
  return `<div class="party-confetti" aria-hidden="true">${bits}</div>`;
}
