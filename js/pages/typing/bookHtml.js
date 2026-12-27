// One book's screen, in two columns from 900px (cover column, content). Not started (or
// Type it again): the cover, Back to the library, "Pick your deadline" with the pace cards
// and the plan box. Started: the goal card and "Your N days", with the cover, the tiles,
// Change the deadline and Start over (asked twice) beside them. Changing the deadline: the
// pace cards for the pages left. Deadline passed: the goal card says so and the pace cards
// for the pages left follow it. Finished: the cover beside the finished block.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { bookStatus } from './bookStatus.js';
import { coverHtml } from './coverHtml.js';
import { paceHtml } from './paceHtml.js';
import { bookGoalHtml } from './bookGoalHtml.js';
import { daysGridHtml } from './daysGridHtml.js';
import { bookSideHtml } from './bookSideHtml.js';
import { finishedHtml } from './finishedHtml.js';
import { kbPickHtml } from './kbPickHtml.js';
import { TYP_BACK } from './typIcons.js';

const backHtml = () => `<button type="button" class="typ-back" data-act="shelf">${TYP_BACK}${t('typ.back')}</button>`;
const leftLead = n => `<p class="typ-pick-lead">${t('typ.pickLeadLeft', { count: n, n: fmtNum(n) })}</p>`;

function pickHtml(ctx, book, s) {
  const left = book.pages - s.page;
  const started = s.state !== 'new';
  return `<h3 class="typ-h" tabindex="-1">${t('typ.pickPace')}</h3>
      ${started ? leftLead(left) : `<p class="typ-pick-lead">${t('typ.pickLead')}</p>`}
      ${ctx.err ? `<p class="typ-err" role="alert">${t('typ.loadFail')}</p>` : ''}
      ${paceHtml(ctx, book, left, { started, page: s.page + 1 })}
      ${kbPickHtml(ctx)}`;
}

function startedHtml(ctx, book, st, s, today) {
  const late = s.state === 'late';
  const left = book.pages - s.page;
  return `${bookGoalHtml(ctx, book, st, s, today)}
      ${late ? `<h4 class="typ-pick-h">${t('typ.pickPace')}</h4>${leftLead(left)}${paceHtml(ctx, book, left, { started: true, focus: false })}` : daysGridHtml(st, s, today)}`;
}

export function bookHtml(ctx) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[book.slug];
  const today = flashDay();
  const s = bookStatus(book, st, today);
  const mode = s.state === 'done' ? 'done' : s.state === 'new' || (ctx.changing && s.state === 'active') ? 'pick' : 'run';
  const note = book.lang ? `<p class="typ-bp-note">${t(`typ.note.${book.lang}`)}</p>` : '';
  const side = mode === 'run' ? bookSideHtml(ctx, today, s.state === 'late') : `${backHtml()}${mode === 'done' ? kbPickHtml(ctx) : ''}`;
  const main = mode === 'done' ? finishedHtml(book, st) : mode === 'pick' ? pickHtml(ctx, book, s) : startedHtml(ctx, book, st, s, today);
  return `<div class="typ-book typ-bp typ-bp-${mode}">
      <div class="typ-bp-side">
        ${coverHtml(ctx, book, mode === 'done')}
        ${note}
        ${side}
      </div>
      <div class="typ-bp-main">
        ${main}
      </div>
    </div>`;
}
