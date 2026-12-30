// The end of a cursive lesson: each item with its best score, then the next lesson or home.
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { esc } from '../mentalMath/esc.js';
import { lessonName } from './lessonName.js';
import { itemName } from './itemName.js';

export function lessonDoneHtml(ctx) {
  const li = ctx.cur.li;
  const items = DR.LESSONS[li].items;
  const passed = items.filter(id => (ctx.store.c[id] || 0) >= DR.PASS).length;
  const rows = items.map(id => {
    const b = ctx.store.c[id];
    return `<li${(b || 0) >= DR.PASS ? ' class="dr-ok"' : ''}><span>${esc(itemName(id))}</span><b>${b == null ? esc(t('dr.notYet')) : esc(t('dr.best', { score: b }))}</b></li>`;
  }).join('');
  const more = li + 1 < DR.LESSONS.length
    ? `<button type="button" class="mm-btn mm-btn-gold" data-act="lesson" data-li="${li + 1}" id="dr-next">${esc(t('dr.nextLesson'))}</button>`
    : '';
  return `
    <div class="dr-play dr-sum">
      <div class="dr-head">
        <p class="mm-kick">${esc(lessonName(li))}</p>
        <h2 class="dr-h" tabindex="-1">${esc(t('dr.lessonDone'))}</h2>
        <p class="dr-made">${esc(t('dr.lessonDoneSub', { n: passed, total: items.length }))}</p>
      </div>
      <ol class="dr-sumlist">${rows}</ol>
      <div class="dr-ctl"><button type="button" class="mm-btn" data-act="lesson" data-li="${li}">${esc(t('dr.redo'))}</button>${more}<button type="button" class="mm-btn" data-act="home">${esc(t('dr.home'))}</button></div>
    </div>`;
}
