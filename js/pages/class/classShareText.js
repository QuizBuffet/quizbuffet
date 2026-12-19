// What a student sends the teacher: the quiz, their name and score, and the result code (the
// part /teachers/ reads; the rest is for people).
import { t } from '../../i18n/t.js';

export function classShareText(ctx) {
  const run = ctx.run;
  return [
    t('teach.shareLine1', { title: ctx.title, id: ctx.id }),
    t('teach.shareLine2', { name: run.name, score: run.res.filter(Boolean).length, total: run.res.length }),
    t('teach.shareLine3', { code: run.code }),
  ].join('\n');
}
