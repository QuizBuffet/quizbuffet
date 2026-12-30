// The game's home view: one big Start (opens the next lesson not passed, or a review once all
// are), Read it and Write it, and every lesson with its best score and a Learn button. The build
// draws it too, for a new visitor, with the buttons disabled until the script runs.
import { t } from '../../i18n/t.js';
import { SH } from '../../data/shorthand.js';
import { esc } from '../mentalMath/esc.js';
import { nextUnit } from './nextUnit.js';

export function homeHtml(store, ready) {
  const dis = ready ? '' : ' disabled';
  const next = nextUnit(store);
  const sub = next ? t('sh.startNext', { lesson: t(`sh.unit.${next.id}`) }) : t('sh.startReview');
  const rows = SH.UNITS.map(u => {
    const rec = store.u[u.id];
    const state = !rec ? t('sh.notYet') : t('sh.best', { right: rec[0], total: rec[1] });
    return `<li class="${rec && rec[2] ? 'mm-ldone' : ''}"><span class="mm-lname">${esc(t(`sh.unit.${u.id}`))}${rec && rec[2] ? ` <span class="mm-check">${esc(t('sh.passed'))}</span>` : ''}</span><span class="mm-sub">${esc(state)}</span><button type="button" class="mm-btn" data-act="learn" data-unit="${u.id}"${dis}>${esc(t('sh.learnBtn'))}</button></li>`;
  }).join('');
  return `
      <div class="mm-big"><button type="button" class="mm-bigbtn mm-go" data-act="start"${dis}><span class="mm-bigt">${esc(t('sh.start'))}</span><span class="mm-bigs">${esc(sub)}</span></button></div>
      <div class="mm-big2">
        <button type="button" class="mm-bigbtn" data-act="read"${dis}><span class="mm-bigt">${esc(t('sh.read'))}</span><span class="mm-bigs">${esc(t('sh.readSub'))}</span></button>
        <button type="button" class="mm-bigbtn" data-act="write"${dis}><span class="mm-bigt">${esc(t('sh.write'))}</span><span class="mm-bigs">${esc(t('sh.writeSub'))}</span></button>
      </div>
      <section class="mm-topic sh-learn-list" aria-labelledby="sh-learn-h">
        <h3 id="sh-learn-h">${esc(t('sh.learnTitle'))}</h3>
        <p class="mm-sub">${esc(t('sh.learnLead'))}</p>
        <ol class="mm-lessons">${rows}</ol>
      </section>`;
}
