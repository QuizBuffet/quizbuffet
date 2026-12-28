// Entry for the static /skills/typing/ page (scripts/build-typing.mjs). The build already drew every
// section for a new visitor; this fills them from qb_typing: the typing box (#typ-app, opening
// on the sample page), the home cards, the library (data/books/index.json), the key lessons
// and the badges. See "Typing practice" in CLAUDE.md.
import { flashDay } from '../quiz/flash/flashDay.js';
import { getTyping } from './getTyping.js';
import { loadBooks } from './loadBooks.js';
import { openTry } from './openTry.js';
import { renderTyp } from './renderTyp.js';
import { renderSide } from './renderSide.js';
import { bindTyp } from './bindTyp.js';
import { detectKb } from './detectKb.js';
import { untilMidnight } from './untilMidnight.js';
import { sendTypEnd } from './sendTypEnd.js';

function initTyping() {
  const root = document.getElementById('typ-app');
  if (!root) return;
  let sample = null;
  try { sample = JSON.parse(root.dataset.try); } catch (_) { return; }
  const store = getTyping();
  const ctx = {
    root, page: root.closest('.typ-page'), sample, view: 'run', books: null, loadErr: false, store, slug: '', run: null, done: null,
    all: false, confirm: false, changing: false, err: false, session: { pages: 0, lessons: 0, sentP: 0, sentL: 0 },
  };
  if (!store.tp) store.tp = Object.values(store.books).reduce((n, b) => n + (b.p || 0), 0);
  root.classList.add('typ-on');
  openTry(ctx, true);
  bindTyp(ctx);
  loadBooks().then(books => { ctx.books = books; }, () => { ctx.loadErr = true; })
    .then(() => { if (ctx.view === 'book') renderTyp(ctx, 'auto'); else renderSide(ctx); });
  if (!store.kb) detectKb().then(kb => { if (!kb || store.kb) return; ctx.kbGuess = kb; if (ctx.view === 'run' && ctx.run.kind === 'try' && !ctx.run.pos) openTry(ctx, true); else if (ctx.view !== 'run') renderSide(ctx); });
  setInterval(() => {
    if (ctx.view === 'run' && ctx.run.pos) return;
    if (flashDay() !== ctx.day) { renderSide(ctx); return; }
    for (const el of ctx.page.querySelectorAll('[data-clock]')) el.textContent = untilMidnight();
  }, 30000);
  addEventListener('pagehide', () => sendTypEnd(ctx));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendTypEnd(ctx); });
}

initTyping();
