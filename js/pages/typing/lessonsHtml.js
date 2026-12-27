// The key lessons list for the keyboard in use (with the keyboard choice above it): one button per lesson with its number, name and best passing result
// ("Not done yet" until passed; a passed lesson also carries a check mark).
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { kbPickHtml } from './kbPickHtml.js';
import { typEsc } from './typEsc.js';
import { lessonName } from './lessonName.js';
import { TYP_CHECK } from './typIcons.js';

export function lessonsHtml(ctx) {
  return `<p class="typ-lead">${t('typ.lessonsLead')}</p>
    ${kbPickHtml(ctx)}
    <ol class="typ-lessons">${lessonsFor(kbOf(ctx)).map((lesson, i) => {
    const best = ctx.store.lessons[lesson.id];
    return `
      <li><button type="button" class="typ-lesson${best ? ' typ-lesson-done' : ''}" data-lesson="${i}">
        <span class="typ-lesson-n">${t('typ.lessonN', { n: i + 1 })}</span>
        <span class="typ-lesson-name" translate="no">${typEsc(lessonName(lesson))}</span>
        <span class="typ-lesson-best">${best ? `${TYP_CHECK}${t('typ.lessonBest', { wpm: best[0], acc: fmtPct(best[1]) })}` : t('typ.lessonNew')}</span>
      </button></li>`;
  }).join('')}
    </ol>`;
}
