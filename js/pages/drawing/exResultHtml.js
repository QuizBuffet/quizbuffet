// After Check on a Ruskin exercise: the score and verdict, what was measured, and Ruskin's
// advice for the exercise in our own words.
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { esc } from '../mentalMath/esc.js';
import { verdictKey } from './verdictKey.js';
import { pct } from './pct.js';

function measures(kind, r) {
  if (kind === 'tone') return [t('dr.r.even', { pct: pct(r.even) }), t('dr.r.tone', { pct: pct(r.tone) }), ...(r.out > 0.02 ? [t('dr.r.out', { pct: pct(r.out) })] : [])];
  if (kind === 'bands') return [t('dr.r.order', { n: Math.round(r.order * 4) }), t('dr.r.range', { pct: pct(r.range) }), t('dr.r.even', { pct: pct(r.even) })];
  if (kind === 'letter') return [t('dr.r.overlap', { pct: pct(r.iou) })];
  return [t('dr.r.fit', { pct: pct(r.fit) }), t('dr.r.steady', { pct: pct(r.steady) })];
}

export function exResultHtml(ctx) {
  const r = ctx.result;
  const ex = DR.EXERCISES.find(e => e.id === ctx.cur.ex);
  const extra = ex.kind === 'tone' && r.tone < 0.3 ? `<li>${esc(t('dr.tooLight'))}</li>` : '';
  return `
        <p class="dr-score"><b>${r.score}</b><span>${esc(t('dr.scoreOf'))}</span></p>
        <p class="mm-verdict ${r.score >= DR.PASS ? 'mm-ok' : 'mm-no'}">${esc(t(verdictKey(r.score)))}</p>
        <p class="dr-meas">${measures(ex.kind, r).map(esc).join(' · ')}</p>
        <div class="dr-tips"><p class="mm-lab">${esc(t('dr.ruskinSays'))}</p><ul>${extra}<li>${esc(t(`dr.hint.${ex.id}`))}</li></ul></div>`;
}
