// The game's first view (also drawn by the build with an empty store, buttons disabled, so the
// script's first draw moves nothing): one big Start that opens the next cursive lesson, then the
// Spencerian lessons and Ruskin's exercises, each with this browser's progress.
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { esc } from '../mentalMath/esc.js';
import { nextItem } from './nextItem.js';
import { lessonName } from './lessonName.js';
import { itemName } from './itemName.js';

export function homeHtml(store, ready) {
  const off = ready ? '' : ' disabled';
  const nx = nextItem(store);
  const sub = nx.all ? t('dr.startAgain') : t('dr.startNext', { lesson: lessonName(nx.li), item: itemName(DR.LESSONS[nx.li].items[nx.ii]) });
  const lessons = DR.LESSONS.map((ls, li) => {
    const done = ls.items.filter(id => (store.c[id] || 0) >= DR.PASS).length;
    return `<li${done === ls.items.length ? ' class="dr-ok"' : ''}><span class="dr-ln">${esc(lessonName(li))}</span><span class="mm-sub">${esc(t('dr.lessonProgress', { done, total: ls.items.length }))}</span><button type="button" class="mm-btn" data-act="lesson" data-li="${li}"${off}>${esc(t('dr.open'))}</button></li>`;
  }).join('');
  const exs = DR.EXERCISES.map(ex => {
    const best = store.d[ex.id];
    const line = ex.kind === 'prompt' ? (store.p[ex.id] ? t('dr.drawn') : t('dr.goDraw')) : best != null ? t('dr.best', { score: best }) : t('dr.notYet');
    return `<li${(best || 0) >= DR.PASS || store.p[ex.id] ? ' class="dr-ok"' : ''}><span class="dr-ln">${esc(t('dr.exFull', { n: ex.n, name: t(`dr.ex.${ex.id}`) }))}</span><span class="mm-sub">${esc(line)}</span><button type="button" class="mm-btn" data-act="ex" data-ex="${ex.id}"${off}>${esc(t('dr.open'))}</button></li>`;
  }).join('');
  return `
      <div class="mm-big">
        <button type="button" class="mm-bigbtn mm-go" data-act="start"${off}><span class="mm-bigt">${esc(t('dr.start'))}</span><span class="mm-bigs">${esc(sub)}</span></button>
      </div>
      <section class="dr-track" aria-labelledby="dr-c-h">
        <h2 id="dr-c-h" class="dr-th">${esc(t('dr.cursiveTitle'))}</h2>
        <p class="dr-tnote">${esc(t('dr.cursiveNote'))}</p>
        <ol class="dr-list">${lessons}</ol>
      </section>
      <section class="dr-track" aria-labelledby="dr-d-h">
        <h2 id="dr-d-h" class="dr-th">${esc(t('dr.drawTitle'))}</h2>
        <p class="dr-tnote">${esc(t('dr.drawNote'))}</p>
        <ol class="dr-list">${exs}</ol>
      </section>
      <p class="mm-note">${esc(t('dr.saved'))}</p>`;
}
