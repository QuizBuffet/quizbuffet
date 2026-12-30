// "Learn it": Ray's lessons by topic, each with its size, how far this device got and Start,
// Continue or Start over (sets of MM.SET in the book's order).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { roman } from './roman.js';

export function learnHtml(lessons, store) {
  const groups = MM.TOPICS.map(([topic]) => [topic, lessons.filter(ls => ls.topic === topic)]).filter(([, l]) => l.length);
  return `
      <div class="mm-learnv">
        <div class="mm-top"><button type="button" class="mm-link" data-act="home">&#8592; ${esc(t('mm.back'))}</button></div>
        <h2 class="mm-h">${esc(t('mm.lessonsTitle'))}</h2>
        <p class="mm-dlead">${esc(t('mm.lessonsLead'))}</p>
        ${groups.map(([topic, list]) => `
        <section class="mm-topic" aria-labelledby="mm-t-${topic}">
          <h3 id="mm-t-${topic}" class="mm-kick">${esc(t(`mm.topic.${topic}`))}</h3>
          <ul class="mm-lessons">${list.map(ls => {
            const st = store.lessons[ls.l] || {};
            const done = Math.min(st.p || 0, ls.p.length);
            const label = st.done ? t('mm.again') : done ? t('mm.cont') : t('mm.start');
            return `
            <li class="${st.done ? 'mm-ldone' : ''}"><span class="mm-lname">${esc(t('mm.lessonName', { n: roman(ls.l) }))}${st.done ? ` <span class="mm-check">${esc(t('mm.lessonDoneShort'))}</span>` : ''}</span>
              <span class="mm-sub">${esc(t('mm.lessonProg', { done: fmtNum(done), total: fmtNum(ls.p.length) }))}</span>
              <span class="mm-bar" aria-hidden="true"><i style="width:${Math.round(done / ls.p.length * 100)}%"></i></span>
              <button type="button" class="mm-btn" data-act="lesson" data-lesson="${ls.l}">${esc(label)}<span class="mm-sr"> ${esc(t('mm.lessonName', { n: roman(ls.l) }))}</span></button></li>`;
          }).join('')}
          </ul>
        </section>`).join('')}
      </div>`;
}
