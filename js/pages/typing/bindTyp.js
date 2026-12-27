// Clicks and tab keys for the typing section: tabs (arrows move between them), book cards,
// deadline choices, Type page, Change the deadline, Start over (asked twice), Type it again,
// lessons, the keyboard choice, Stop, and the share link (counted, never blocked).
import { TYP_TABS } from './tabsHtml.js';
import { renderTyp } from './renderTyp.js';
import { openPage } from './openPage.js';
import { openLesson } from './openLesson.js';
import { startChallenge } from './startChallenge.js';
import { saveTyping } from './saveTyping.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function bindTyp(ctx) {
  const root = ctx.root;
  const show = (view, focus) => { ctx.view = view; ctx.confirm = false; ctx.changing = false; ctx.err = false; ctx.run = null; renderTyp(ctx, focus); };
  const toTab = (id, focus) => { ctx.tab = id; show(id === 'books' ? 'shelf' : 'lessons', focus); };
  const drop = () => { delete ctx.store.books[ctx.slug]; saveTyping(ctx.store); show('book', 'h'); };
  const acts = {
    shelf: () => toTab('books', 'h'),
    lessons: () => toTab('lessons', 'h'),
    book: () => show('book', 'auto'),
    leave: () => (ctx.run && ctx.run.kind === 'lesson' ? toTab('lessons', 'h') : show('book', 'auto')),
    type: () => openPage(ctx),
    change: () => { ctx.changing = true; ctx.confirm = false; renderTyp(ctx, 'h'); },
    restart: () => { ctx.confirm = true; renderTyp(ctx); root.querySelector('[data-act="restart-no"]').focus(); },
    'restart-no': () => { ctx.confirm = false; renderTyp(ctx); root.querySelector('[data-act="restart"]').focus(); },
    'restart-yes': drop,
    again: drop,
  };
  root.addEventListener('click', e => {
    const share = e.target.closest('[data-share]');
    if (share) { trackEvent('share', { method: 'whatsapp', placement: 'typing', book: share.dataset.share }); return; }
    const tab = e.target.closest('[data-tab]');
    if (tab) { toTab(tab.dataset.tab, 'tab'); return; }
    const book = e.target.closest('[data-book]');
    if (book) { ctx.slug = book.dataset.book; show('book', 'auto'); return; }
    const pace = e.target.closest('[data-days]');
    if (pace) { startChallenge(ctx, ctx.slug, Number(pace.dataset.days), pace.dataset.pace); show('book', 'auto'); return; }
    const kb = e.target.closest('[data-kb]');
    if (kb) { ctx.store.kb = kb.dataset.kb; saveTyping(ctx.store); renderTyp(ctx); root.querySelector('[data-kb][aria-pressed="true"]').focus(); return; }
    const lesson = e.target.closest('[data-lesson]');
    if (lesson) { openLesson(ctx, Number(lesson.dataset.lesson)); return; }
    const act = e.target.closest('[data-act]');
    if (act && acts[act.dataset.act]) acts[act.dataset.act]();
  });
  root.addEventListener('keydown', e => {
    if (!e.target.closest('[role="tab"]') || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const i = TYP_TABS.indexOf(ctx.tab);
    const n = TYP_TABS.length;
    toTab(TYP_TABS[{ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]], 'tab');
  });
}
