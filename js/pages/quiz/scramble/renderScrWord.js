// One term: the saffron clue card, the fuse ("worth now"), the denim rack (slots), the tray of
// scrambled type blocks and the stamp buttons Hint / Clear / Skip. Tap a block (or type its
// letter) to drop it into the next empty slot; the block leaves a gap in the tray. Tap a placed
// block (or press Backspace) to send it back. When every slot is filled the answer is checked:
// right solves it (points from scrPoints.js), wrong turns the blocks tomato, shakes them and
// waits. Hint (at most SCRAMBLE.HINT_MAX per term) locks the next letter from the start as a
// denim block and costs points; Skip reveals the term and ends the streak. After either, the
// panel (scrAfterHtml.js) with Next (Enter).
import { SCRAMBLE } from '../../../data/scramble.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { slotsHtml } from './slotsHtml.js';
import { termLetters } from './termLetters.js';
import { scrUpper } from './scrUpper.js';
import { foldLetter } from './foldLetter.js';
import { scrAfterHtml } from './scrAfterHtml.js';
import { scrToolsHtml } from './scrToolsHtml.js';
import { scrCoinHtml } from './scrCoinHtml.js';
import { scrBlockLook } from './scrBlockLook.js';
import { endScrTerm } from './endScrTerm.js';
import { nextScrTerm } from './nextScrTerm.js';
import { saveScrRun } from './saveScrRun.js';
import { tickScrClock } from './tickScrClock.js';

export function renderScrWord(ctx) {
  const { s } = ctx;
  const cur = s.cur;
  const term = ctx.byKey[s.keys[s.i]];
  const letters = termLetters(term.a);
  const n = letters.length;
  const tile = k => letters[cur.order[k]];
  const shown = ch => scrUpper(ch, ctx.lang);
  const done = cur.state !== 'play';
  const maxHints = Math.min(SCRAMBLE.HINT_MAX, n - 1);
  const tiles = cur.order.map((_, k) => {
    const { c, r } = scrBlockLook(k);
    return `<button type="button" class="scr-tile scr-blk scr-c-${c}" style="--r:${r}deg" data-t="${k}">${scrEsc(shown(tile(k)))}</button>`;
  }).join('');
  const rowsWide = n <= 8 ? n : Math.ceil(n / 2);
  const rowsNarrow = Math.ceil(n / Math.ceil(n / 6));
  const kind = t(term.kind === 'a' ? 'scr.kindAcronym' : 'scr.kindTerm');
  ctx.root.innerHTML = `<div class="scr scr-play${cur.state === 'solved' ? ' scr-solved' : ''}${cur.state === 'skipped' ? ' scr-skipped' : ''}${term.d.length > 150 ? ' scr-long' : ''}">
    <div class="scr-cardw"><span class="scr-tack" aria-hidden="true"></span><div class="scr-card">
      <p class="scr-clue-k">${scrEsc(t('scr.clueOf', { kind }))}</p>
      <p class="scr-clue">${scrEsc(term.d)}</p>
    </div></div>
    <div class="scr-fuserow">
      <span class="scr-lab scr-fuselab">${t('scr.worth')}</span>
      <span class="scr-fuse" aria-hidden="true"><span class="scr-fuse-in"></span></span>
      <span class="scr-worth"></span>
      <span class="scr-pcoin">${scrCoinHtml(s.streak)}</span>
    </div>
    <div class="scr-rack">${slotsHtml(term.a, t('scr.answer'))}</div>
    <p class="scr-msg" role="status" aria-live="polite">${done ? t(cur.state === 'solved' ? 'scr.solved' : 'scr.skipped') : ''}</p>
    ${done ? scrAfterHtml(ctx, term) : `<div class="scr-tray" role="group" aria-label="${t('scr.letters')}" style="--tw:${rowsWide};--tp:${rowsNarrow};--bmax:${n <= 8 ? 88 : 68}px">${tiles}</div>
    <div class="scr-foot">${scrToolsHtml()}</div>`}
  </div>`;
  const box = ctx.root.firstElementChild;
  const slotEls = [...box.querySelectorAll('.scr-slot')];
  const tileEls = [...box.querySelectorAll('.scr-tile')];
  const msg = box.querySelector('.scr-msg');
  const row = box.querySelector('.scr-slots');
  tickScrClock(ctx);
  // The clue card may shrink and scroll on a short screen, but never below its label and about
  // two lines of clue (or its whole height when shorter).
  const card = box.querySelector('.scr-card');
  box.querySelector('.scr-cardw').style.setProperty('--cmin', `${Math.min(card.scrollHeight, innerWidth >= 720 ? 124 : innerHeight > 700 ? 104 : 86)}px`);

  const paint = pop => {
    slotEls.forEach((el, i) => {
      const k = cur.slots[i];
      const ch = done ? shown(letters[i]) : k == null ? '' : shown(tile(k));
      el.textContent = ch;
      el.classList.toggle('scr-on', !!ch);
      el.classList.toggle('scr-lock', !done && i < cur.hints);
      el.classList.toggle('scr-pop', i === pop);
      el.disabled = done || i < cur.hints || k == null;
      el.setAttribute('aria-label', ch ? (done || i < cur.hints ? ch : t('scr.slotTake', { letter: ch })) : t('scr.slotEmpty', { n: i + 1 }));
    });
    const used = new Set(cur.slots.filter(k => k != null));
    tileEls.forEach((el, k) => { el.disabled = used.has(k); el.classList.toggle('scr-gone', used.has(k)); });
    const hint = box.querySelector('[data-act="hint"]');
    if (hint) {
      hint.disabled = cur.hints >= maxHints;
      if (hint.disabled) hint.title = t('scr.hintMax'); else hint.removeAttribute('title');
    }
  };
  const unwrong = () => { row.classList.remove('scr-wrong'); msg.textContent = ''; };
  const check = () => {
    if (cur.slots.some(k => k == null)) { row.classList.remove('scr-wrong'); return; }
    const right = cur.slots.every((k, i) => shown(tile(k)) === shown(letters[i]));
    if (right) { endScrTerm(ctx, 'solved'); return; }
    row.classList.remove('scr-wrong');
    void row.offsetWidth;
    row.classList.add('scr-wrong');
    msg.textContent = t('scr.wrong');
  };
  const place = k => {
    const i = cur.slots.findIndex((v, j) => v == null && j >= cur.hints);
    if (i < 0 || cur.slots.includes(k)) return;
    cur.slots[i] = k;
    msg.textContent = '';
    saveScrRun(s);
    paint(i);
    check();
  };
  const takeBack = i => {
    if (i < cur.hints || cur.slots[i] == null) return;
    cur.slots[i] = null;
    unwrong();
    saveScrRun(s);
    paint();
  };
  const hint = () => {
    if (cur.hints >= maxHints) return;
    cur.hints++;
    cur.slots = letters.map(() => null);
    for (let i = 0; i < cur.hints; i++) cur.slots[i] = cur.order.findIndex((v, k) => shown(tile(k)) === shown(letters[i]) && !cur.slots.includes(k));
    unwrong();
    saveScrRun(s);
    paint(cur.hints - 1);
    tickScrClock(ctx);
  };
  const typed = key => {
    const free = k => !cur.slots.includes(k);
    const ks = cur.order.map((_, k) => k).filter(free);
    // A typed "e" fills an "É" slot with the É block (keyboards rarely have the accent), else
    // the same letter, else the same letter without its accent.
    const want = letters[cur.slots.findIndex((v, j) => v == null && j >= cur.hints)];
    const fit = want != null && foldLetter(want) === foldLetter(key) ? ks.find(k => shown(tile(k)) === shown(want)) : null;
    const k = fit ?? ks.find(k => shown(tile(k)) === shown(key)) ?? ks.find(k => foldLetter(tile(k)) === foldLetter(key));
    if (k != null) place(k);
  };

  if (done) {
    paint();
    const next = box.querySelector('#scr-next');
    next?.addEventListener('click', () => nextScrTerm(ctx));
    next?.focus({ preventScroll: true });
    ctx.key = e => { if (e.key === 'Enter' && !e.target.closest?.('button, a, summary')) { e.preventDefault(); nextScrTerm(ctx); } };
    return;
  }
  paint();
  box.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.t != null) {
      const k = +b.dataset.t;
      const hadFocus = document.activeElement === b;
      place(k);
      if (hadFocus && ctx.s.cur === cur && cur.state === 'play') tileEls.find(el => !el.disabled)?.focus({ preventScroll: true });
    } else if (b.dataset.s != null) takeBack(+b.dataset.s);
    else if (b.dataset.act === 'hint') hint();
    else if (b.dataset.act === 'clear') { cur.slots = cur.slots.map((k, i) => (i < cur.hints ? k : null)); unwrong(); saveScrRun(s); paint(); }
    else if (b.dataset.act === 'skip') endScrTerm(ctx, 'skipped');
  });
  ctx.key = e => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const i = cur.slots.findLastIndex((k, j) => k != null && j >= cur.hints);
      if (i >= 0) takeBack(i);
    } else if (e.key.length === 1 && /[\p{L}\p{N}]/u.test(e.key)) {
      e.preventDefault();
      typed(e.key);
    }
  };
}
