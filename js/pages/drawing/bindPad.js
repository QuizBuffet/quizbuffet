// Drawing on the paper (.dr-paper): two stacked canvases, the ink so far and the stroke being
// drawn (so a see-through pencil line never darkens where it overlaps itself). Points are kept
// in ctx.ink as [x, y, ms] from 0 to 1 across the paper, so the drawing survives a resize.
// Nothing is drawn after Check (ctx.result set) until Try again.
import { drawStrokes } from './drawStrokes.js';

export function bindPad(ctx, paper, pen) {
  const [base, live] = paper.querySelectorAll('canvas');
  const w = paper.clientWidth; const h = paper.clientHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  for (const c of [base, live]) {
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    c.style.width = `${w}px`; c.style.height = `${h}px`;
    c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const gb = base.getContext('2d'); const gl = live.getContext('2d');
  drawStrokes(gb, ctx.ink, w, h, pen.width, pen.alpha);
  let cur = null; let id = null;
  const at = e => {
    const r = live.getBoundingClientRect();
    return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)), Math.round(e.timeStamp)];
  };
  const paint = () => { gl.clearRect(0, 0, w, h); drawStrokes(gl, [cur], w, h, pen.width, pen.alpha); };
  live.onpointerdown = e => {
    if (ctx.result || id !== null) return;
    e.preventDefault();
    id = e.pointerId;
    live.setPointerCapture(id);
    cur = [at(e)];
    paint();
  };
  live.onpointermove = e => {
    if (e.pointerId !== id) return;
    for (const ev of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) cur.push(at(ev));
    paint();
  };
  live.onpointerup = live.onpointercancel = e => {
    if (e.pointerId !== id) return;
    id = null;
    ctx.ink.push(cur);
    drawStrokes(gb, [cur], w, h, pen.width, pen.alpha);
    gl.clearRect(0, 0, w, h);
    cur = null;
    ctx.onInk?.();
  };
}
