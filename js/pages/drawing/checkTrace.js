// Check on a cursive item: scores the ink against the guide at the size it was drawn
// (traceScore.js), keeps the best score, sends drawing_end and shows the result.
import { DR } from '../../data/drawing.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { glyphFit } from './glyphFit.js';
import { sampleStroke } from './sampleStroke.js';
import { traceScore } from './traceScore.js';
import { saveDr } from './saveDr.js';
import { renderDr } from './renderDr.js';

export function checkTrace(ctx) {
  if (!ctx.ink.length) { ctx.empty = true; renderDr(ctx); return; }
  const { w, h } = ctx.geo;
  const { strokes, map, scale } = glyphFit(ctx.cur.id, w, h);
  const guide = strokes.map(st => sampleStroke(st, 0.06).map(map));
  const ink = ctx.ink.map(st => st.map(([x, y]) => [x * w, y * h]));
  ctx.result = traceScore(guide, ink, Math.max(DR.TOL_PX, DR.TOL * scale));
  const id = ctx.cur.id;
  ctx.store.c[id] = Math.max(ctx.store.c[id] || 0, ctx.result.score);
  saveDr(ctx.store);
  trackEvent('drawing_end', { track: 'cursive', item: id, score: ctx.result.score });
  renderDr(ctx, 'next');
}
