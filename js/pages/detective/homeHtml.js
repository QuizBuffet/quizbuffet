// The home view: one big Start (the next case not answered), the score tiles and the ten case
// files with where each stands. The build draws it too (empty record, buttons disabled), so the
// browser's first draw moves nothing. Needs only each case's id, title and answer.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { dtScore } from './dtScore.js';
import { nextCase } from './nextCase.js';
import { caseState } from './caseState.js';

const MARK = { new: '', right: '&#10003;', hint: '&#10003;', wrong: '&#10007;' };

export function homeHtml(store, cases, ready) {
  const s = dtScore(store, cases);
  const next = nextCase(store, cases);
  const off = ready ? '' : ' disabled';
  const sub = next ? t('dt.startNext', { n: next.id, title: next.title }) : t('dt.startDone', { total: s.total });
  const tile = (lab, val) => `<div class="mm-tile"><span class="mm-lab">${esc(lab)}</span><b>${esc(val)}</b></div>`;
  const files = cases.map(c => {
    const st = caseState(store, c);
    return `<li class="dt-file dt-s-${st}"><button type="button" class="dt-open" data-case="${c.id}"${off}><span class="dt-num">${c.id}</span><span class="dt-name" lang="en">${esc(c.title)}</span><span class="dt-st"><span aria-hidden="true">${MARK[st]}</span> ${esc(t(`dt.status.${st}`))}</span></button></li>`;
  }).join('');
  return `
      <div class="mm-big dt-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${off}><span class="mm-bigt">${esc(t('dt.start'))}</span><span class="mm-bigs">${esc(sub)}</span></button></div>
      <div class="mm-me">${tile(t('dt.score'), t('dt.scoreOf', { n: s.points, total: s.total }))}${tile(t('dt.closed'), t('dt.scoreOf', { n: s.closed, total: s.total }))}${tile(t('dt.hintsUsed'), String(s.hints))}</div>
      <p class="dt-rule">${esc(t('dt.scoring'))}</p>
      <h2 class="mm-h dt-h">${esc(t('dt.filesTitle'))}</h2>
      <ol class="dt-files">${files}</ol>`;
}
