// Draws the typing section into its mount: the tabs and the current screen (library, a book,
// the lessons list, a typing run or the result after one; the library, a book and the lessons
// list also carry the keyboard choice). `focus`: 'tab' the selected tab,
// 'h' the screen's heading, 'auto' its main button (else the heading); a run always puts the
// cursor in its text box.
import { t } from '../../i18n/t.js';
import { tabsHtml } from './tabsHtml.js';
import { shelfHtml } from './shelfHtml.js';
import { bookHtml } from './bookHtml.js';
import { lessonsHtml } from './lessonsHtml.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';
import { bindRun } from './bindRun.js';
import { paintRun } from './paintRun.js';
import { loadBookPage } from './loadBookPage.js';
import { kbPickHtml } from './kbPickHtml.js';

function screenHtml(ctx) {
  if (ctx.view === 'run') return runHtml(ctx);
  if (ctx.view === 'done') return doneHtml(ctx);
  if (ctx.view === 'lessons') return lessonsHtml(ctx);
  if (!ctx.books) return `<p class="typ-wait"${ctx.loadErr ? ' role="alert"' : ''}>${t(ctx.loadErr ? 'typ.loadFail' : 'typ.loading')}</p>`;
  return `${ctx.view === 'book' ? bookHtml(ctx) : shelfHtml(ctx)}${kbPickHtml(ctx)}`;
}

export function renderTyp(ctx, focus = '') {
  const root = ctx.root;
  root.innerHTML = `${tabsHtml(ctx)}
    <div class="typ-panel" id="typ-panel" role="tabpanel" aria-labelledby="typ-tab-${ctx.tab}">${screenHtml(ctx)}</div>`;
  if (ctx.view === 'run') {
    bindRun(ctx, root);
    paintRun(ctx, root);
    root.querySelector('#typ-in').focus({ preventScroll: true });
    root.querySelector('.typ-run').scrollIntoView({ block: 'nearest' });
    return;
  }
  if (ctx.view === 'book' && ctx.books) {
    const st = ctx.store.books[ctx.slug];
    if (st && !st.f) loadBookPage(ctx.slug, st.p).catch(() => {});
  }
  const el = focus === 'tab' ? root.querySelector('[role="tab"][aria-selected="true"]')
    : focus === 'auto' ? root.querySelector('[data-focus]') || root.querySelector('.typ-h')
      : focus === 'h' ? root.querySelector('.typ-h') || root.querySelector('[role="tab"][aria-selected="true"]') : null;
  if (el) el.focus();
}
