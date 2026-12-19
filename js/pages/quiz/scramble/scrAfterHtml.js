// Under a finished term: "Solved!" with its points (and how they add up when speed or hints
// changed them) or "Skipped. The answer:", then the term as written and its full definition,
// and Next (or See results after the last term).
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';

export function scrAfterHtml(ctx, term) {
  const { s } = ctx;
  const p = s.cur.pts;
  const head = s.cur.state === 'solved'
    ? `<p class="scr-pts">${t('scr.solved')} ${t('scr.pts', { n: fmtNum(p.total) })}</p>${p.speed || p.hint ? `<p class="scr-note">${t('scr.breakdown', { base: fmtNum(p.base), speed: fmtNum(p.speed), hint: fmtNum(p.hint) })}</p>` : ''}`
    : `<p class="scr-pts">${t('scr.skipped')}</p>`;
  const last = s.i + 1 >= s.keys.length;
  return `<div class="scr-after">${head}
    <p class="scr-term">${scrEsc(term.a)}</p>
    <p class="scr-p">${scrEsc(term.def)}</p>
    <div class="scr-tools"><button type="button" class="scr-btn scr-main" id="scr-next">${t(last ? 'scr.finish' : 'scr.next')}</button></div>
  </div>`;
}
