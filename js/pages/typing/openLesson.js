// Opens lesson number `i` (0-based) as a typing run with a freshly made drill.
import { t } from '../../i18n/t.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { makeLesson } from './makeLesson.js';
import { lessonName } from './lessonName.js';
import { newRun } from './newRun.js';
import { renderTyp } from './renderTyp.js';

export function openLesson(ctx, i) {
  const kb = kbOf(ctx);
  const lesson = lessonsFor(kb)[i];
  if (!lesson) return;
  ctx.tab = 'lessons';
  ctx.run = newRun('lesson', makeLesson(i, kb), { lesson: i, title: t('typ.runLesson', { n: i + 1, name: lessonName(lesson) }) });
  ctx.view = 'run';
  renderTyp(ctx);
}
