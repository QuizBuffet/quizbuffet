// The Daily 10 card of "Three more ways to play": ten squares that fill with today's answers (gold
// right, salmon hatched missed), the date, and one try a day; once done, the score, the share
// buttons and when the next one opens. Same ten problems for everyone on the US Eastern date.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { shareRowHtml } from './shareRowHtml.js';
import { dailyShareText } from './dailyShareText.js';
import { MM } from '../../data/mentalMath.js';

function squares(res, label) {
  const cells = Array.from({ length: MM.SET }, (_, i) => `<span class="${res[i] === undefined ? '' : res[i] ? 'mh-sq-r' : 'mh-sq-w'}"></span>`).join('');
  return `<p class="mh-squares"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}>${cells}</p>`;
}

export function dailyCardHtml(s) {
  const d = s.daily;
  const off = s.ready ? '' : ' disabled';
  const res = (d && d.res) || [];
  const date = `<b class="mh-date">${esc(s.dateText || '')}</b>`;
  if (d && d.done) {
    const n = res.filter(Boolean).length;
    return `<div class="mh-card mh-daily mh-daily-done">
            ${squares(res, t('mm.squaresAria', { right: n, total: res.length }))}
            <h3>${esc(t('mm.dailyTitle'))}</h3>
            <p class="mh-cardsub">${date} <span class="mh-dscore"><b>${n}</b> ${esc(t('mm.dailyOf', { n: MM.SET }))}</span></p>
            ${shareRowHtml(dailyShareText(res), 'daily')}
            <p class="mh-sub">${esc(t('mm.dailyNext', { time: s.untilEt || '' }))}</p>
          </div>`;
  }
  const started = res.length > 0;
  const right = res.filter(Boolean).length;
  return `<div class="mh-card mh-daily">
            ${squares(res, started ? t('mm.squaresAria', { right, total: res.length }) : '')}
            <h3>${esc(t('mm.dailyTitle'))}</h3>
            <p class="mh-cardsub">${date} ${esc(t('mm.dailyLead'))}</p>
            <button type="button" class="mh-btn mh-gold" data-act="daily"${off}>${esc(t(started ? 'mm.dailyCont' : 'mm.dailyPlay'))}</button>
          </div>`;
}
