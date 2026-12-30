// Judges a drawing on the write-it pad against one form, generously: the direction of the
// start-to-stop line (within 40 degrees), its length (lengthBounds, so the pairs stay apart), the
// side a curve swells to, a line kept fairly straight; a circle closed and the right size; a dot
// small. pts are pad pixels, unit is the pad's size of 1 (the length of K). Returns a reason code:
// ok, empty, back, dir, short, long, side, curve, straight, open, small, big, dot.
import { SH } from '../../data/shorthand.js';
import { samplePath } from './samplePath.js';
import { shapeOf } from './shapeOf.js';
import { lengthBounds } from './lengthBounds.js';

const CIRCLE_SPLIT = () => Math.sqrt(shapeOf(samplePath(SH.STROKES.cS)).w * shapeOf(samplePath(SH.STROKES.cL)).w);

export function judgeStroke(pts, unit, formId) {
  const f = SH.STROKES[formId];
  if (!pts || !pts.length) return 'empty';
  const s = shapeOf(pts);
  const size = Math.max(s.w, s.h) / unit;
  if (f.kind === 'dot') return size <= 0.25 && s.len / unit <= 0.45 ? 'ok' : 'dot';
  if (s.len / unit < 0.12) return f.kind === 'circle' ? 'small' : 'empty';
  if (f.kind === 'circle') {
    const big = Math.max(s.w, s.h);
    if (Math.hypot(s.z.x - s.a.x, s.z.y - s.a.y) > 0.5 * big || s.len < 2 * big) return 'open';
    const split = CIRCLE_SPLIT();
    if (formId === 'cS') return size < split ? 'ok' : 'big';
    if (size < split) return 'small';
    return size <= 1.4 ? 'ok' : 'big';
  }
  const m = shapeOf(samplePath(f));
  let diff = Math.abs(s.angle - m.angle) % 360;
  if (diff > 180) diff = 360 - diff;
  if (diff >= 140) return 'back';
  if (diff > 40) return 'dir';
  const [lo, hi] = lengthBounds(formId);
  const c = s.chord / unit;
  if (c < lo) return 'short';
  if (c > hi) return 'long';
  if (f.kind === 'line') return Math.abs(s.dev) <= 0.2 ? 'ok' : 'straight';
  const want = Math.sign(m.dev);
  if (s.dev * want >= 0.04) return 'ok';
  return Math.abs(s.dev) < 0.04 ? 'curve' : 'side';
}
