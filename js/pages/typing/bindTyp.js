// Clicks for the typing page (one listener on the whole page section): book cards and the six
// biggest books, the language filter, the sort order, See all, a pace picked for a deadline,
// Start typing or Set this deadline, Type page, Continue typing, the page of the day, Change
// the deadline, Start over (asked twice), Type it again, lessons and their groups, a practice
// drill of the slowest keys, the keyboard choice, Stop, the breadcrumb, and the share link
// (counted, never blocked).
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveTyping } from './saveTyping.js';
import { startChallenge } from './startChallenge.js';
import { openPage } from './openPage.js';
import { openLesson } from './openLesson.js';
import { openDayPage } from './openDayPage.js';
import { openDrill } from './openDrill.js';
import { openTry } from './openTry.js';
import { renderTyp } from './renderTyp.js';
import { renderSide } from './renderSide.js';

export function bindTyp(ctx) {
  const page = ctx.page;
  const reset = () => { ctx.confirm = false; ctx.changing = false; ctx.err = false; ctx.pace = undefined; };
  const show = (view, focus) => { reset(); ctx.view = view; ctx.run = null; ctx.jump = true; renderTyp(ctx, focus); };
  const home = () => { reset(); openTry(ctx, true); page.closest('#seo-static').scrollIntoView({ block: 'start' }); };
  const toSection = id => { reset(); openTry(ctx, true); const el = document.getElementById(id); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } };
  const drop = () => { delete ctx.store.books[ctx.slug]; saveTyping(ctx.store); show('book', 'h'); };
  const redraw = (part, sel) => { renderSide(ctx, part); const el = sel && page.querySelector(sel); if (el) el.focus({ preventScroll: true }); };
  const refocus = sel => { renderTyp(ctx); const el = ctx.root.querySelector(sel); if (el) el.focus({ preventScroll: true }); };
  const deadline = el => startChallenge(ctx, ctx.slug, Number(el.dataset.days), el.dataset.pace);
  const acts = {
    home,
    shelf: () => toSection('books'),
    lessons: () => toSection('lessons'),
    try: () => { reset(); ctx.jump = true; openTry(ctx); },
    book: () => show('book', 'auto'),
    leave: () => { const kind = ctx.run && ctx.run.kind; if (kind === 'lesson') toSection('lessons'); else if (kind === 'page' || (kind === 'drill' && ctx.slug)) show('book', 'auto'); else home(); },
    type: () => openPage(ctx),
    day: () => openDayPage(ctx),
    drill: () => { const keys = ctx.done && ctx.done.slow; if (keys && keys.length) openDrill(ctx, keys); },
    begin: el => { deadline(el); reset(); openPage(ctx); },
    set: el => { deadline(el); show('book', 'auto'); },
    all: () => { ctx.all = true; redraw('books', '[data-act="fewer"]'); },
    fewer: () => { ctx.all = false; redraw('books', '[data-act="all"]'); document.getElementById('books').scrollIntoView({ block: 'start' }); },
    change: () => { ctx.changing = true; ctx.confirm = false; ctx.pace = undefined; renderTyp(ctx, 'h'); },
    restart: () => { ctx.confirm = true; refocus('[data-act="restart-no"]'); },
    'restart-no': () => { ctx.confirm = false; refocus('[data-act="restart"]'); },
    'restart-yes': drop,
    again: drop,
  };
  const pick = (key, value) => { ctx.store[key] = value; saveTyping(ctx.store); };
  page.addEventListener('click', e => {
    const hit = sel => e.target.closest(sel);
    const share = hit('[data-share]');
    if (share) { trackEvent('share', { method: 'whatsapp', placement: 'typing', book: share.dataset.share }); return; }
    const act = hit('[data-act]');
    if (act) { if (acts[act.dataset.act]) acts[act.dataset.act](act); return; }
    const book = hit('[data-book]');
    if (book) { ctx.slug = book.dataset.book; show('book', 'auto'); return; }
    const cont = hit('[data-cont]');
    if (cont) { ctx.slug = cont.dataset.cont; reset(); openPage(ctx); return; }
    const pace = hit('[data-pick]');
    if (pace) { ctx.pace = pace.dataset.pick; refocus(`[data-pick="${pace.dataset.pick}"]`); return; }
    const lang = hit('[data-lang]');
    if (lang) { pick('lang', lang.dataset.lang); ctx.all = false; redraw('books', `[data-lang="${lang.dataset.lang}"]`); return; }
    const sort = hit('[data-sort]');
    if (sort) { pick('sort', sort.dataset.sort); redraw('books', `[data-sort="${sort.dataset.sort}"]`); return; }
    const kb = hit('[data-kb]');
    if (kb) {
      pick('kb', kb.dataset.kb);
      const inBox = ctx.root.contains(kb);
      if (ctx.view === 'run' && ctx.run.kind === 'try' && !ctx.run.pos) openTry(ctx, true); else if (ctx.view !== 'run') renderTyp(ctx);
      const el = (inBox ? ctx.root : page).querySelector(`${inBox ? '' : '#typ-lessons '}[data-kb="${kb.dataset.kb}"]`);
      if (el) el.focus({ preventScroll: true });
      return;
    }
    const group = hit('[data-group]');
    if (group) { ctx.group = group.getAttribute('aria-expanded') === 'true' ? '' : group.dataset.group; redraw('lessons', `[data-group="${group.dataset.group}"]`); return; }
    const lesson = hit('[data-lesson]');
    if (lesson) { reset(); openLesson(ctx, Number(lesson.dataset.lesson)); }
  });
}
