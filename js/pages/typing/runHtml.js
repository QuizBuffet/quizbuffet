// The typing surface for a run. Head: the title (the book's own title for a book page, "Try it
// now" over the sample page) and Stop. A lesson adds its new keys (newKeysHtml.js) and a mark
// per lesson (lessonDotsHtml.js). Then the place ("Page 1 of 3", "Lesson 13 of 22") beside the
// share typed, over a thin progress bar. Then two columns from 900px: the text (one span per
// character) under an invisible text box that takes the keys, the "Next key" line with the
// streak and the heat badge (paintHeat.js), the keyboard guide (a note says it shows on wider
// screens) and its finger legend; and the side column (runSideHtml.js). Drawn by the build for
// the sample page (no ctx.books, no document) and by the browser for every run.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { kbOf } from './kbOf.js';
import { lessonsFor } from './lessonsFor.js';
import { textHtml } from './textHtml.js';
import { nextKeyHtml } from './nextKeyHtml.js';
import { keyboardHtml } from './keyboardHtml.js';
import { legendHtml } from './legendHtml.js';
import { newKeysHtml } from './newKeysHtml.js';
import { lessonDotsHtml } from './lessonDotsHtml.js';
import { runSideHtml } from './runSideHtml.js';

export function runHtml(ctx) {
  const run = ctx.run;
  const kb = kbOf(ctx);
  const sample = run.kind === 'try';
  const book = run.kind === 'page' ? (ctx.books || []).find(b => b.slug === ctx.slug) : null;
  const st = book ? ctx.store.books[ctx.slug] : null;
  const lessons = run.kind === 'lesson' ? lessonsFor(kb) : null;
  const lesson = lessons ? lessons[run.lesson] : null;
  const group = lesson ? TYPING.GROUPS.find(g => run.lesson >= g.from && run.lesson < g.to) : null;
  const place = book && st ? t('typ.cardActive', { page: fmtNum(Math.min((st.p || 0) + 1, book.pages)), pages: fmtNum(book.pages) })
    : lesson ? t('typ.runLessonPos', { n: fmtNum(run.lesson + 1), count: fmtNum(lessons.length), group: group ? t(`typ.group.${group.id}`) : '' })
      : '';
  const pct = run.text.length ? Math.floor(run.pos / run.text.length * 100) : 0;
  return `<div class="typ-run typ-run-${run.kind}">
      <div class="typ-run-head">
        <div>${sample ? `<p class="typ-kick">${t('typ.tryKicker')}</p>` : ''}
        <h3 class="typ-h typ-run-title" tabindex="-1">${typEsc(book ? book.title : run.title)}</h3></div>
        ${sample ? '' : `<button type="button" class="typ-btn2 typ-run-stop" data-act="leave">${t('typ.leave')}</button>`}
      </div>
      ${lesson ? `${newKeysHtml(lesson, kb)}
      ${lessonDotsHtml(lessons, ctx.store.lessons || {}, run.lesson)}` : ''}
      <p class="typ-run-pos"><span>${place}</span><span class="typ-run-pct" id="typ-pct">${t('typ.runTyped', { pct: fmtPct(pct) })}</span></p>
      <div class="typ-prog" id="typ-prog" role="progressbar" aria-label="${t('typ.runProgLabel')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
      <div class="typ-run-cols">
        <div class="typ-run-main">
          <div class="typ-box" id="typ-box">
            <div class="typ-text" id="typ-text"${run.lang ? ` lang="${run.lang}"` : ''}>${textHtml(run.text)}</div>
            <textarea class="typ-in" id="typ-in" aria-label="${t('typ.inputLabel')}" aria-describedby="typ-text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" rows="1"></textarea>
            <p class="typ-hint" id="typ-hint">${t('typ.focusHint')}</p>
          </div>
          <div class="typ-run-keyrow">
            <p class="typ-next" id="typ-next">${nextKeyHtml(run.text[run.pos], kb)}</p>
            <p class="typ-run-live"><span id="typ-streak" class="typ-streak"></span><span id="typ-heat" class="typ-heat"></span></p>
          </div>
          <p class="typ-kbnarrow">${t('typ.kbNarrow')}</p>
          ${keyboardHtml(kb)}
          ${legendHtml()}
          <p class="typ-kbnote">${t('typ.wrongKey')}</p>
        </div>
        ${runSideHtml(ctx)}
      </div>
    </div>`;
}
