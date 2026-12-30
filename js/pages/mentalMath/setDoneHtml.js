// The end of a lesson set or of the Daily 10: the score, the squares, a perfect stamp, new badges,
// and what to do next (next 10 or all lessons; for the daily the share buttons).
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { roman } from './roman.js';
import { shareRowHtml } from './shareRowHtml.js';
import { dailyShareText } from './dailyShareText.js';
import { newBadgesHtml } from './newBadgesHtml.js';

export function setDoneHtml(d) {
  const n = d.res.filter(Boolean).length;
  const title = d.kind === 'daily' ? t('mm.dailyTitle') : `${t('mm.lessonName', { n: roman(d.lesson) })} · ${t(`mm.topic.${d.topic}`)}`;
  const next = d.kind === 'daily'
    ? `${shareRowHtml(dailyShareText(d.res), 'daily')}<div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="go">${esc(t('mm.go'))}</button><button type="button" class="mm-btn" data-act="home">${esc(t('mm.home'))}</button></div>`
    : `<div class="mm-row">${d.more ? `<button type="button" class="mm-btn mm-btn-gold" data-act="lesson" data-lesson="${d.lesson}">${esc(t('mm.nextSet'))}</button>` : `<p class="mm-flag">${esc(t('mm.lessonDone'))}</p>`}<button type="button" class="mm-btn" data-act="learn">${esc(t('mm.toLessons'))}</button></div>`;
  return `
      <div class="mm-done">
        <p class="mm-kick">${esc(title)}</p>
        <h2 class="mm-card-n"><b>${n}</b> <span>${esc(t('mm.setScore', { total: d.res.length }))}</span></h2>
        <p class="mm-squares" aria-label="${esc(t('mm.squaresAria', { right: n, total: d.res.length }))}">${d.res.map(r => `<span class="${r ? 'mm-sq-r' : 'mm-sq-w'}"></span>`).join('')}</p>
        ${n === d.res.length ? `<p class="mm-flag">${esc(t('mm.perfect'))}</p>` : ''}
        ${newBadgesHtml(d.badges)}
        ${next}
      </div>`;
}
