// After Check on a cursive item: the score and verdict in words, what was measured, the tips
// (a missed direction or missed parts first, then Spencer's common faults for this letter, in
// our own words), and the Report control for the letter model.
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { GLYPHS } from '../../data/spencerGlyphs.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { verdictKey } from './verdictKey.js';
import { pct } from './pct.js';

export function traceResultHtml(ctx) {
  const r = ctx.result;
  const vk = verdictKey(r.score);
  const tips = [];
  if (r.dir < 0.8) tips.push(t('dr.tipDir'));
  if (r.cov < 0.8) tips.push(t('dr.tipCov'));
  for (const f of GLYPHS[ctx.cur.id].f) tips.push(t(`dr.fault.${f}`));
  return `
        <p class="dr-score"><b>${r.score}</b><span>${esc(t('dr.scoreOf'))}</span></p>
        <p class="mm-verdict ${r.score >= DR.PASS ? 'mm-ok' : 'mm-no'}">${esc(t(vk))}</p>
        <p class="dr-meas">${esc(t('dr.covered', { pct: pct(r.cov) }))} · ${esc(t('dr.onGuide', { pct: pct(r.prec) }))} · ${esc(t(r.dir >= 0.8 ? 'dr.dirOk' : 'dr.dirBad'))}</p>
        <div class="dr-tips"><p class="mm-lab">${esc(t('dr.tipsTitle'))}</p><ul>${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        ${reportQuestionHtml({ _storageKey: 'drawing--cursive', id: ctx.cur.id })}`;
}
