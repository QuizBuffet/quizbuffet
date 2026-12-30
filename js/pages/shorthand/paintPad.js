// Paints the write-it pad: squares as long as K, the faint model with its gold start dot while
// the guide is on (until answered), the player's stroke, and after Check the model in light gold
// beside it. st = { u (pixels per unit), guide, form, pts, done }.
import { SH } from '../../data/shorthand.js';
import { samplePath } from './samplePath.js';
import { shapeOf } from './shapeOf.js';

function line(c, pts, color, width, dash = []) {
  c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
  if (pts.length === 1) c.lineTo(pts[0].x + 0.1, pts[0].y);
  c.stroke();
}

export function paintPad(canvas, st) {
  const c = canvas.getContext('2d');
  const W = canvas.clientWidth, H = canvas.clientHeight, u = st.u;
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  c.clearRect(0, 0, W, H);
  c.strokeStyle = '#2c3a76'; c.lineWidth = 1; c.setLineDash([]);
  c.beginPath();
  for (let x = (W / 2) % u; x < W; x += u) { c.moveTo(x, 0); c.lineTo(x, H); }
  for (let y = (H / 2) % u; y < H; y += u) { c.moveTo(0, y); c.lineTo(W, y); }
  c.stroke();
  const g = SH.STROKES[st.form];
  const raw = samplePath(g);
  const box = shapeOf(raw).box;
  const model = raw.map(p => ({ x: W / 2 + (p.x - (box.minX + box.maxX) / 2) * u, y: H / 2 + (p.y - (box.minY + box.maxY) / 2) * u }));
  const showModel = (st.guide && !st.done) || st.done;
  if (showModel) {
    const color = st.done ? '#f0d588' : '#8e98c8';
    if (g.kind === 'dot') { c.fillStyle = color; c.beginPath(); c.arc(model[0].x, model[0].y, 6, 0, 7); c.fill(); }
    else line(c, model, color, st.done ? 4 : 3, st.done ? [] : [8, 7]);
    if (!st.done && g.kind !== 'dot') { c.fillStyle = '#f0d588'; c.beginPath(); c.arc(model[0].x, model[0].y, 8, 0, 7); c.fill(); }
  }
  if (st.pts.length) line(c, st.pts, '#ffffff', 5);
}
