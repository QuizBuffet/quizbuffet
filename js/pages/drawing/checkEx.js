// Check on one of Ruskin's exercises: measures the ink off screen (inkAlpha.js) or as lines
// (Exercise II), scores it, keeps the best score, sends drawing_end and shows the result.
import { DR } from '../../data/drawing.js';
import { SHAPES } from '../../data/ruskinShapes.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { exInfo } from './exInfo.js';
import { inkAlpha } from './inkAlpha.js';
import { cellMeans } from './cellMeans.js';
import { letterMask } from './letterMask.js';
import { toneScore } from './toneScore.js';
import { bandScore } from './bandScore.js';
import { overlapScore } from './overlapScore.js';
import { outlineScore } from './outlineScore.js';
import { sectionCurves } from './sectionCurves.js';
import { sampleStroke } from './sampleStroke.js';
import { saveDr } from './saveDr.js';
import { renderDr } from './renderDr.js';

const N = 200;

function measure(kind, ink, variant) {
  if (kind === 'outline') {
    const model = sampleStroke(sectionCurves(SHAPES[variant]), 0.01);
    return outlineScore(model, ink, 0.06);
  }
  const dark = inkAlpha(ink, kind, N);
  if (kind === 'letter') return overlapScore(Array.from(dark, v => (v > 0.2 ? 1 : 0)), letterMask(variant, N));
  const grid = kind === 'tone' ? DR.GRID : 5;
  const cells = cellMeans(dark, N, 0.1, 0.9, grid, kind === 'tone' ? DR.GRID : 4);
  if (kind === 'bands') return bandScore(cells[0].map((_, c) => cells.map(row => row[c])));
  const total = dark.reduce((s, v) => s + v, 0);
  const inside = cells.flat().reduce((s, v) => s + v, 0) * ((0.8 * N) ** 2 / (DR.GRID * DR.GRID));
  return toneScore(cells.flat(), total ? Math.max(0, 1 - inside / total) : 0);
}

export function checkEx(ctx) {
  if (!ctx.ink.length) { ctx.empty = true; renderDr(ctx); return; }
  const { ex, variant } = exInfo(ctx.cur);
  ctx.result = measure(ex.kind, ctx.ink, variant);
  ctx.store.d[ex.id] = Math.max(ctx.store.d[ex.id] || 0, ctx.result.score);
  saveDr(ctx.store);
  trackEvent('drawing_end', { track: 'drawing', item: variant ? `${ex.id}-${String(variant).toLowerCase()}` : ex.id, score: ctx.result.score });
  renderDr(ctx, 'next');
}
