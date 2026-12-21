// The panel under the rack once a term is over. Solved: a denim SET stamp with a check, the
// points in big tomato serif, the term and its definition, how the points add up when hints or
// the 3-in-a-row double changed them, and a denim Next term. Skipped: a tomato SKIPPED stamp,
// the term and definition, "Streak reset to 0." and a tomato Next. The last term says See results.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { SCR_CHECK, SCR_ARROW } from './scrIcons.js';

export function scrAfterHtml(ctx, term) {
  const { s } = ctx;
  const solved = s.cur.state === 'solved';
  const p = s.cur.pts;
  const last = s.i + 1 >= s.keys.length;
  const notes = solved
    ? [p.hint ? t('scr.breakdown', { worth: fmtNum(p.worth), hint: fmtNum(p.hint) }) : '', p.doubled ? t('scr.doubled') : ''].filter(Boolean).join(' ')
    : t('scr.streakReset');
  return `<div class="scr-panel ${solved ? 'scr-panel-set' : 'scr-panel-skip'}">
      <div class="scr-phead"><span class="scr-stamp">${solved ? `${t('scr.set')}${SCR_CHECK}` : t('scr.skipped')}</span>
      ${solved ? `<span class="scr-gain"><span aria-hidden="true">+${fmtNum(p.total)}</span><span class="scr-sr">${t('scr.pts', { n: fmtNum(p.total) })}</span></span>` : ''}</div>
      <div class="scr-pbody">
        <p class="scr-pterm"><b>${scrEsc(term.a)}</b> ${scrEsc(term.def)}</p>
        ${notes ? `<p class="scr-pnote">${notes}</p>` : ''}
      </div>
      <button type="button" class="scr-cta ${solved ? 'scr-cta-den' : 'scr-cta-tom'}" id="scr-next">${t(last ? 'scr.finish' : 'scr.next')}${SCR_ARROW}</button>
    </div>`;
}
