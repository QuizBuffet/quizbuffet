// After Check, the "tracing" Ruskin lays over the work, painted on the top canvas: the outline to
// copy, sized onto the player's drawing (Exercise II), or the letter's true outline (V).
import { SHAPES } from '../../data/ruskinShapes.js';
import { sectionCurves } from './sectionCurves.js';
import { sampleStroke } from './sampleStroke.js';
import { letterFit } from './letterFit.js';

export function drawExTop(g, kind, variant, ink, side) {
  g.save();
  g.strokeStyle = '#a8740f';
  g.lineWidth = Math.max(2, side * 0.008);
  g.lineJoin = 'round';
  if (kind === 'letter') {
    const f = letterFit(g, variant, side);
    g.font = f.font;
    g.strokeText(variant, f.x, f.y);
  }
  if (kind === 'outline') {
    const model = sampleStroke(sectionCurves(SHAPES[variant]), 0.01);
    const all = ink.flat();
    const bx = v => [Math.min(...v), Math.max(...v)];
    const [ax0, ax1] = bx(all.map(p => p[0])); const [ay0, ay1] = bx(all.map(p => p[1]));
    const [mx0, mx1] = bx(model.map(p => p[0])); const [my0, my1] = bx(model.map(p => p[1]));
    const k = Math.min((ax1 - ax0) / (mx1 - mx0 || 1), (ay1 - ay0) / (my1 - my0 || 1));
    const map = ([x, y]) => [((ax0 + ax1) / 2 + (x - (mx0 + mx1) / 2) * k) * side, ((ay0 + ay1) / 2 + (y - (my0 + my1) / 2) * k) * side];
    g.beginPath();
    model.forEach((p, i) => { const [x, y] = map(p); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.stroke();
  }
  g.restore();
}
