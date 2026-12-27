// The screen after a run: a check medal, the heading, any badge just earned, stat cards and the
// way on. A book page: Speed, Accuracy and Wrong keys with comparison chips, today's goal, the
// streak, the next badge, its slowest keys with a drill on them, Type the next page and Stop
// for today (after the last page the finished block instead). A lesson: passed or not (with
// the accuracy to aim for), Next lesson or Try again, and after the last lesson a way to the
// books. The page of the day: its result and the streak. The sample page and a keys drill:
// the result and a way on (neither is counted).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { TYPING } from '../../data/typing.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { typEsc } from './typEsc.js';
import { bookStatus } from './bookStatus.js';
import { finishedHtml } from './finishedHtml.js';
import { lessonName } from './lessonName.js';
import { doneHeadHtml } from './doneHeadHtml.js';
import { doneStatsHtml } from './doneStatsHtml.js';
import { doneGoalHtml } from './doneGoalHtml.js';
import { doneStreakHtml } from './doneStreakHtml.js';
import { doneBadgeHtml } from './doneBadgeHtml.js';
import { slowKeysHtml } from './slowKeysHtml.js';
import { TYP_BACK } from './typIcons.js';

const keysRun = d => (d.best >= TYPING.STREAK_SHOW ? `<p class="typ-dn-note">${t('typ.bestStreak', { n: fmtNum(d.best) })}</p>` : '');
const actions = html => `<div class="typ-actions typ-dn-actions">${html}</div>`;

function pageDone(ctx, d) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[book.slug];
  if (d.finished) return `${doneHeadHtml({ title: typEsc(book.title), badges: d.badges })}${finishedHtml(book, st)}
    <div class="typ-actions typ-actions-low"><button type="button" class="typ-back" data-act="shelf">${TYP_BACK}${t('typ.back')}</button></div>`;
  const today = flashDay();
  const s = bookStatus(book, st, today);
  const page = d.page || st.p;
  const sub = d.prevTop > 0 && d.wpm > d.prevTop ? t('typ.doneFastest')
    : t('typ.progress', { page: fmtNum(s.page), pages: fmtNum(book.pages), pct: fmtPct(Math.floor(s.pct)) });
  return `${doneHeadHtml({ title: t('typ.pageDone', { page: fmtNum(page) }), sub, badges: d.badges })}
    ${doneStatsHtml(d, ctx.store)}
    <div class="typ-ccs typ-ccs3">${doneGoalHtml(book, s, ctx.store)}${doneStreakHtml(ctx.store, today)}${doneBadgeHtml(ctx.store, kbOf(ctx), today)}</div>
    ${slowKeysHtml(d.slow, kbOf(ctx))}${keysRun(d)}
    ${actions(`<button type="button" class="typ-btn typ-btn-big" data-act="type" data-focus>${t('typ.typeNext', { page: fmtNum(page + 1) })}</button>
      <button type="button" class="typ-btn2" data-act="home">${t('typ.stopToday')}</button>`)}`;
}

function lessonDone(ctx, d) {
  const lessons = lessonsFor(kbOf(ctx));
  const last = d.lesson === lessons.length - 1;
  const note = !d.passed ? t('typ.lessonRetry', { acc: fmtPct(d.acc), pass: fmtPct(TYPING.PASS_ACC) })
    : last ? t('typ.lessonsEnd') : t('typ.lessonPass', { acc: fmtPct(d.acc) });
  const again = `<button type="button" class="typ-btn${d.passed ? '2' : ' typ-btn-big'}" data-lesson="${d.lesson}"${d.passed ? '' : ' data-focus'}>${t('typ.tryAgain')}</button>`;
  const next = !d.passed ? '' : last
    ? `<button type="button" class="typ-btn typ-btn-big" data-act="shelf" data-focus>${t('typ.toBooks')}</button>`
    : `<button type="button" class="typ-btn typ-btn-big" data-lesson="${d.lesson + 1}" data-focus>${t('typ.nextLesson')}</button>`;
  const name = `<span translate="no">${typEsc(lessonName(lessons[d.lesson]))}</span>`;
  return `${doneHeadHtml({ title: t('typ.lessonDone'), sub: name, medal: d.passed, badges: d.badges })}
    ${doneStatsHtml(d, ctx.store)}
    <p class="typ-dn-note typ-dn-lead">${note}</p>${keysRun(d)}
    ${actions(`${next}${again}
      <button type="button" class="typ-btn2" data-act="lessons">${t('typ.backLessons')}</button>`)}`;
}

function dayDone(ctx, d) {
  return `${doneHeadHtml({ title: t('typ.dayDoneTitle'), badges: d.badges })}
    ${doneStatsHtml(d, ctx.store)}
    <div class="typ-ccs typ-ccs1">${doneStreakHtml(ctx.store, flashDay())}</div>
    ${actions(`<button type="button" class="typ-btn typ-btn-big" data-act="shelf" data-focus>${t('typ.pickBook')}</button>
      <button type="button" class="typ-btn2" data-act="home">${t('typ.stopToday')}</button>`)}`;
}

function tryDone(ctx, d) {
  return `${doneHeadHtml({ title: t('typ.tryDone') })}
    ${doneStatsHtml(d, ctx.store)}
    <p class="typ-dn-note typ-dn-lead">${t('typ.tryDoneText')}</p>
    ${actions(`<button type="button" class="typ-btn typ-btn-big" data-act="shelf" data-focus>${t('typ.pickBook')}</button>
      <button type="button" class="typ-btn2" data-act="try">${t('typ.tryAgain')}</button>`)}`;
}

function drillDone(ctx, d) {
  const keys = (d.slow || []).map(k => k.toUpperCase()).join(' ');
  const back = ctx.slug
    ? `<button type="button" class="typ-btn2" data-act="book">${t('typ.backBook')}</button>`
    : `<button type="button" class="typ-btn2" data-act="home">${t('typ.stopToday')}</button>`;
  return `${doneHeadHtml({ title: t('typ.drillDone'), sub: keys ? typEsc(t('typ.drillRun', { keys })) : '' })}
    ${doneStatsHtml(d, ctx.store)}
    <p class="typ-dn-note typ-dn-lead">${t('typ.drillNote')}</p>
    ${actions(`<button type="button" class="typ-btn typ-btn-big" data-act="drill" data-focus>${t('typ.drillAgain')}</button>${back}`)}`;
}

const KINDS = { page: pageDone, lesson: lessonDone, day: dayDone, try: tryDone, drill: drillDone };

export function doneHtml(ctx) {
  return `<div class="typ-done typ-dn typ-dn-${ctx.done.kind}">${KINDS[ctx.done.kind](ctx, ctx.done)}</div>`;
}
