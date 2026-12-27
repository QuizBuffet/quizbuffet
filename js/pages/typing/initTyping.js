// Entry for the static /typing/ page (scripts/build-typing.mjs): the book challenges and the key
// lessons in #typ-app. The library list and each book's pages are fetched from data/books/;
// progress lives in qb_typing. See "Typing practice" in CLAUDE.md.
import { getTyping } from './getTyping.js';
import { loadBooks } from './loadBooks.js';
import { renderTyp } from './renderTyp.js';
import { bindTyp } from './bindTyp.js';
import { sendTypEnd } from './sendTypEnd.js';
import { detectKb } from './detectKb.js';

function initTyping() {
  const root = document.getElementById('typ-app');
  if (!root) return;
  const ctx = {
    root, tab: 'books', view: 'shelf', books: null, loadErr: false, store: getTyping(), slug: '', run: null, done: null,
    confirm: false, changing: false, err: false, session: { pages: 0, lessons: 0, sentP: 0, sentL: 0 },
  };
  root.classList.add('typ-on');
  renderTyp(ctx);
  bindTyp(ctx);
  loadBooks().then(books => { ctx.books = books; }, () => { ctx.loadErr = true; })
    .then(() => { if (ctx.view === 'shelf') renderTyp(ctx); });
  if (!ctx.store.kb) detectKb().then(kb => { if (!kb || ctx.store.kb) return; ctx.kbGuess = kb; if (ctx.view !== 'run' && ctx.view !== 'done') renderTyp(ctx); });
  addEventListener('pagehide', () => sendTypEnd(ctx));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendTypEnd(ctx); });
}

initTyping();
