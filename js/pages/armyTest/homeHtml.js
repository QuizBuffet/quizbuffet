// The start view: the for-fun notice (never an IQ score), the five parts with their questions and
// clocks, Start, and this browser's best. The build draws it too, with Start disabled.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { AT } from '../../data/armyTest.js';
import { esc } from '../mentalMath/esc.js';
import { fmtSec } from './fmtSec.js';

export function homeHtml(store, ready) {
  const total = AT.PARTS.reduce((s, p) => s + p.n, 0);
  const secs = AT.PARTS.reduce((s, p) => s + p.sec, 0);
  const parts = AT.PARTS.map((p, i) => `<li><b>${esc(t('at.partN', { n: i + 1 }))}: ${esc(t(`at.part.${p.id}`))}</b><span>${esc(t('at.partMeta', { n: p.n, time: fmtSec(p.sec) }))}</span></li>`).join('');
  const best = store.plays ? `<p class="at-best">${esc(t('at.best', { score: fmtNum(store.best), total }))}</p>` : '';
  return `
      <p class="at-fun" role="note"><b>${esc(t('at.funTitle'))}</b> ${esc(t('at.fun'))}</p>
      <ol class="at-parts">${parts}</ol>
      <p class="at-meta">${esc(t('at.totalMeta', { n: total, time: fmtSec(secs) }))}</p>
      <div class="mm-big at-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${ready ? '' : ' disabled'}><span class="mm-bigt">${esc(t('at.start'))}</span><span class="mm-bigs">${esc(t('at.startSub'))}</span></button></div>
      ${best}`;
}
