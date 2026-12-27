// The key lessons for the keyboard in use: the keyboard choice, how many are done with a bar
// and the lesson that comes next, then the four groups (TYPING.GROUPS). `openGroup` is the
// group open on phones (the one holding the next lesson unless the visitor opened another).
// Drawn by the build (QWERTY, empty store) and again by the browser.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { kbOf } from './kbOf.js';
import { lessonsFor } from './lessonsFor.js';
import { lessonName } from './lessonName.js';
import { kbPickHtml } from './kbPickHtml.js';
import { lessonGroupHtml } from './lessonGroupHtml.js';

export function lessonsHtml(ctx) {
  const lessons = lessonsFor(kbOf(ctx));
  const store = ctx.store;
  const done = lessons.filter(l => store.lessons[l.id]).length;
  const next = lessons.findIndex(l => !store.lessons[l.id]);
  const nextGroup = TYPING.GROUPS.find(g => next >= g.from && next < g.to);
  const open = ctx.group === undefined ? (nextGroup || TYPING.GROUPS[0]).id : ctx.group;
  return `${kbPickHtml(ctx)}
    <div class="typ-lp">
      <strong>${t('typ.lessonsDone', { done: fmtNum(done), n: fmtNum(lessons.length) })}</strong>
      <span class="typ-lp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="${done}" aria-label="${t('typ.lessonsTitle')}"><span style="width:${(done / lessons.length * 100).toFixed(1)}%"></span></span>
      <span class="typ-lp-next" translate="no">${next < 0 ? t('typ.lessonsAllDone') : typEsc(t('typ.lessonsNext', { n: next + 1, name: lessonName(lessons[next]) }))}</span>
    </div>
    <div class="typ-lgs">${TYPING.GROUPS.map(g => lessonGroupHtml(g, lessons, store, next, g.id === open)).join('')}
    </div>`;
}
