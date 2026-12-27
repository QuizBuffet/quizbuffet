// One group of key lessons (Home row, Top row, Bottom row, All together): its name, a summary
// that opens and closes the list on phones (the list always shows on wide screens), and one
// button per lesson with its number, its name and Done, Next up or nothing.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { typEsc } from './typEsc.js';
import { lessonName } from './lessonName.js';
import { TYP_CHECK } from './typIcons.js';

export function lessonGroupHtml(group, lessons, store, next, open) {
  const mine = lessons.slice(group.from, group.to);
  const done = mine.filter(l => store.lessons[l.id]).length;
  const sum = done === mine.length ? t('typ.groupAllDone', { count: mine.length }) : done ? t('typ.groupSome', { done: fmtNum(done), count: mine.length }) : t('typ.groupNone', { count: mine.length });
  return `<section class="typ-lg typ-lg-${group.hue}${open ? ' typ-open' : ''}" aria-labelledby="typ-lg-${group.id}">
      <h3 class="typ-lg-h" id="typ-lg-${group.id}">${t(`typ.group.${group.id}`)}</h3>
      <button type="button" class="typ-lg-sum" data-group="${group.id}" aria-expanded="${open}" aria-controls="typ-lg-list-${group.id}"><span>${sum}</span><span class="typ-lg-open">${t('typ.groupOpen')}</span><span class="typ-lg-close">${t('typ.groupClose')}</span></button>
      <ol class="typ-lg-list" id="typ-lg-list-${group.id}">${mine.map((lesson, k) => {
    const i = group.from + k;
    const best = store.lessons[lesson.id];
    const tag = best ? t('typ.lessonTagDone') : i === next ? t('typ.lessonTagNext') : '';
    return `
        <li><button type="button" class="typ-ls${best ? ' typ-ls-done' : i === next ? ' typ-ls-next' : ''}" data-lesson="${i}" aria-label="${typEsc(t('typ.runLesson', { n: i + 1, name: lessonName(lesson) }))}${tag ? `, ${tag}` : ''}"${best ? ` title="${typEsc(t('typ.lessonBest', { wpm: best[0], acc: fmtPct(best[1]) }))}"` : ''}>
          <span class="typ-ls-n" aria-hidden="true">${best ? TYP_CHECK : i + 1}</span>
          <span class="typ-ls-name" translate="no">${typEsc(lessonName(lesson))}</span>
          ${tag ? `<span class="typ-ls-tag">${tag}</span>` : ''}
        </button></li>`;
  }).join('')}
      </ol>
    </section>`;
}
