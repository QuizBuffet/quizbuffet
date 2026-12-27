// Draws the typing box (#typ-app). On the landing page it holds the sample page ("Try it now")
// and the sections around it are redrawn too (renderSide). Anything else (a book's screen, a
// run, the result after one) is a focused view: #seo-static gets .typ-focus, which hides every
// other section, and the box shows a breadcrumb and the screen alone, like a page of its own.
// `focus`: 'h' the screen's heading, 'auto' its main button (else the heading); a run puts the
// cursor in its text box, except the sample page shown on arrival (`quiet`). `ctx.jump`
// scrolls the view to its top once.
import { t } from '../../i18n/t.js';
import { runHtml } from './runHtml.js';
import { doneHtml } from './doneHtml.js';
import { bookHtml } from './bookHtml.js';
import { crumbHtml } from './crumbHtml.js';
import { bindRun } from './bindRun.js';
import { paintRun } from './paintRun.js';
import { loadBookPage } from './loadBookPage.js';
import { renderSide } from './renderSide.js';

function screenHtml(ctx) {
  if (ctx.view === 'run') return runHtml(ctx);
  if (ctx.view === 'done') return doneHtml(ctx);
  if (!ctx.books) return `<p class="typ-wait"${ctx.loadErr ? ' role="alert"' : ''}>${t(ctx.loadErr ? 'typ.loadFail' : 'typ.loading')}</p>`;
  return bookHtml(ctx);
}

export function renderTyp(ctx, focus = '', quiet = false) {
  const root = ctx.root;
  const wrap = root.closest('#seo-static');
  const landing = ctx.view === 'run' && ctx.run.kind === 'try';
  wrap.classList.toggle('typ-focus', !landing);
  root.innerHTML = `${landing ? '' : crumbHtml(ctx)}${screenHtml(ctx)}`;
  if (landing) renderSide(ctx);
  const jump = ctx.jump;
  ctx.jump = false;
  if (jump) (landing ? root : wrap).scrollIntoView({ block: 'start' });
  if (ctx.view === 'run') {
    bindRun(ctx, root);
    paintRun(ctx, root);
    if (!quiet) root.querySelector('#typ-in').focus({ preventScroll: true });
    return;
  }
  if (ctx.view === 'book' && ctx.books) {
    const st = ctx.store.books[ctx.slug];
    if (st && !st.f) loadBookPage(ctx.slug, st.p).catch(() => {});
  }
  const el = focus === 'auto' ? root.querySelector('[data-focus]') || root.querySelector('.typ-h')
    : focus === 'h' ? root.querySelector('.typ-h') : null;
  if (el) el.focus({ preventScroll: true });
}
