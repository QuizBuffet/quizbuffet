// The side column of a run: three tiles with the live speed, accuracy and wrong-key counts
// (paintRun.js fills the numbers) and one dark card by kind: today's page goal for a book page
// (the book's place when no deadline is running), lessons passed for a lesson, a line for the
// page of the day, and a line saying the sample page or a practice drill is not counted.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { bookStatus } from './bookStatus.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { runStats } from './runStats.js';

const tile = (id, label, value, unit) => `<div class="typ-rt"><span class="typ-rt-l">${label}</span><strong class="typ-rt-n" id="${id}">${value}</strong><span class="typ-rt-u">${unit}</span></div>`;
const bar = pct => `<span class="typ-rc-bar"><span style="width:${Math.max(0, Math.min(100, Math.round(pct)))}%"></span></span>`;
const card = (kicker, big, rest = '') => `<div class="typ-rc"><p class="typ-rc-k">${kicker}</p>${big ? `<p class="typ-rc-big">${big}</p>` : ''}${rest}</div>`;
const note = text => `<p class="typ-rc-note">${text}</p>`;

function cardHtml(ctx) {
  const run = ctx.run;
  if (run.kind === 'page') {
    const book = (ctx.books || []).find(b => b.slug === ctx.slug);
    const st = book && ctx.store.books[ctx.slug];
    if (!st) return '';
    const s = bookStatus(book, st, flashDay());
    if (s.state === 'active') return card(t('typ.goalTitle'), t('typ.runGoal', { done: fmtNum(s.doneToday), count: s.goal, goal: fmtNum(s.goal) }), bar(s.goal ? s.doneToday / s.goal * 100 : 100));
    return card(t('typ.runBook'), t('typ.cardActive', { page: fmtNum(Math.min(s.page + 1, book.pages)), pages: fmtNum(book.pages) }), bar(s.pct));
  }
  if (run.kind === 'lesson') {
    const lessons = lessonsFor(kbOf(ctx));
    const done = lessons.filter(l => ctx.store.lessons[l.id]).length;
    return card(t('typ.runLessons'), t('typ.lessonsDone', { done: fmtNum(done), n: fmtNum(lessons.length) }), bar(done / lessons.length * 100));
  }
  if (run.kind === 'day') return card(t('typ.dayTitle'), '', note(t('typ.dayCounts')));
  return card(t('typ.runFree'), '', note(t(run.kind === 'try' ? 'typ.runTryNote' : 'typ.runDrillNote')));
}

export function runSideHtml(ctx) {
  const { wpm, acc } = runStats(ctx.run);
  return `<div class="typ-run-side">
        <div class="typ-rts">
          ${tile('typ-wpm', t('typ.runSpeed'), fmtNum(wpm), t('typ.runSpeedUnit'))}
          ${tile('typ-acc', t('typ.runAcc'), fmtPct(acc), t('typ.runAccUnit'))}
          ${tile('typ-errs', t('typ.runErr'), fmtNum(ctx.run.errors), t('typ.runErrUnit'))}
        </div>
        ${cardHtml(ctx)}
      </div>`;
}
