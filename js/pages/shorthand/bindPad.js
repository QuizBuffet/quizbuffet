// Sizes the write-it pad to its box (sharp on any screen) and lets the player draw one stroke with
// a finger, pen or mouse: a new touch starts the stroke over. Locked once the answer is checked.
import { SH } from '../../data/shorthand.js';
import { paintPad } from './paintPad.js';

export function bindPad(ctx) {
  const canvas = ctx.root.querySelector('#sh-pad');
  if (!canvas) return;
  const q = ctx.run.qs[ctx.run.i];
  const form = q.item.startsWith('v:') ? SH.VOWELS[q.item.slice(2)].form : q.item.startsWith('w:') ? SH.BRIEFS[q.item.slice(2)].form : q.item;
  const W = canvas.clientWidth;
  const u = W / 3.2, H = Math.round(u * 2.3);
  canvas.style.height = `${H}px`;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  const pad = ctx.pad;
  pad.u = u;
  const paint = () => paintPad(canvas, { u, guide: ctx.store.g, form, pts: pad.pts, done: !!ctx.run.last });
  paint();
  if (ctx.run.last) return;
  let down = false;
  const at = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    down = true; pad.pts = [at(e)];
    canvas.setPointerCapture?.(e.pointerId);
    paint();
  });
  canvas.addEventListener('pointermove', e => {
    if (!down) return;
    for (const ev of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) pad.pts.push(at(ev));
    paint();
  });
  const up = () => { down = false; };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
}
