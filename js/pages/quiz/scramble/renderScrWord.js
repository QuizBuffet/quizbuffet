// One term: the clue, the answer slots, the scrambled letter tiles and Hint / Clear / Skip.
// Tap a tile (or type its letter) to put it in the next empty slot; tap a filled slot (or press
// Backspace) to take it back. When every slot is filled the answer is checked: right solves it
// (points from scrPoints.js), wrong shakes the row and waits. Hint locks the next letter from
// the start and costs points; Skip reveals the term and ends the streak. After either, the term
// and its definition show with Next (Enter).
import { SCRAMBLE } from '../../../data/scramble.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { slotsHtml } from './slotsHtml.js';
import { termLetters } from './termLetters.js';
import { scrUpper } from './scrUpper.js';
import { foldLetter } from './foldLetter.js';
import { scrAfterHtml } from './scrAfterHtml.js';
import { endScrTerm } from './endScrTerm.js';
import { nextScrTerm } from './nextScrTerm.js';
import { saveScrRun } from './saveScrRun.js';

export function renderScrWord(ctx) {
  const { s } = ctx;
  const cur = s.cur;
  const term = ctx.byKey[s.keys[s.i]];
  const letters = termLetters(term.a);
  const tile = k => letters[cur.order[k]];
  const shown = ch => scrUpper(ch, ctx.lang);
  const done = cur.state !== 'play';
  const tiles = cur.order.map((_, k) => `<button type="button" class="scr-tile" data-t="${k}">${scrEsc(shown(tile(k)))}</button>`).join('');
  ctx.root.innerHTML = `<div class="scr scr-word${cur.state === 'solved' ? ' scr-solved' : ''}${cur.state === 'skipped' ? ' scr-skipped' : ''}">
    <p class="scr-clue-k">${t('scr.clue')}</p>
    <p class="scr-clue">${scrEsc(term.d)}</p>
    ${slotsHtml(term.a, t('scr.answer'))}
    <p class="scr-msg" role="status" aria-live="polite"></p>
    ${done ? scrAfterHtml(ctx, term) : `<div class="scr-pool" role="group" aria-label="${t('scr.letters')}">${tiles}</div>
    <div class="scr-tools">
      <button type="button" class="scr-btn" data-act="hint">${t('scr.hint', { cost: fmtNum(SCRAMBLE.HINT_COST) })}</button>
      <button type="button" class="scr-btn" data-act="clear">${t('scr.clear')}</button>
      <button type="button" class="scr-btn" data-act="skip">${t('scr.skip')}</button>
    </div>
    <p class="scr-note scr-keys">${t('scr.keys')}</p>`}
  </div>`;
  const box = ctx.root.firstElementChild;
  const slotEls = [...box.querySelectorAll('.scr-slot')];
  const tileEls = [...box.querySelectorAll('.scr-tile')];
  const msg = box.querySelector('.scr-msg');
  const row = box.querySelector('.scr-slots');

  const paint = pop => {
    slotEls.forEach((el, i) => {
      const k = cur.slots[i];
      const ch = done ? shown(letters[i]) : k == null ? '' : shown(tile(k));
      el.textContent = ch;
      el.classList.toggle('scr-lock', !done && i < cur.hints);
      el.classList.toggle('scr-pop', i === pop);
      el.disabled = done || i < cur.hints || k == null;
      el.setAttribute('aria-label', ch ? (done || i < cur.hints ? ch : t('scr.slotTake', { letter: ch })) : t('scr.slotEmpty', { n: i + 1 }));
    });
    const used = new Set(cur.slots.filter(k => k != null));
    tileEls.forEach((el, k) => { el.disabled = used.has(k); });
    const hint = box.querySelector('[data-act="hint"]');
    if (hint) hint.disabled = cur.hints >= letters.length - 1;
  };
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
    row.classList.remove('scr-wrong');
    msg.textContent = '';
    saveScrRun(s);
    paint();
  };
  const hint = () => {
    if (cur.hints >= letters.length - 1) return;
    cur.hints++;
    cur.slots = letters.map(() => null);
    for (let i = 0; i < cur.hints; i++) cur.slots[i] = cur.order.findIndex((v, k) => shown(tile(k)) === shown(letters[i]) && !cur.slots.includes(k));
    row.classList.remove('scr-wrong');
    msg.textContent = '';
    saveScrRun(s);
    paint(cur.hints - 1);
  };
  const typed = key => {
    const free = k => !cur.slots.includes(k);
    const ks = cur.order.map((_, k) => k).filter(free);
    // A typed "e" fills an "É" slot with the É tile (keyboards rarely have the accent), else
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
    next?.focus();
    ctx.key = e => { if (e.key === 'Enter' && !e.target.closest?.('button, a')) { e.preventDefault(); nextScrTerm(ctx); } };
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
      if (hadFocus && ctx.s.cur === cur && cur.state === 'play') tileEls.find(el => !el.disabled)?.focus();
    } else if (b.dataset.s != null) takeBack(+b.dataset.s);
    else if (b.dataset.act === 'hint') hint();
    else if (b.dataset.act === 'clear') { cur.slots = cur.slots.map((k, i) => (i < cur.hints ? k : null)); row.classList.remove('scr-wrong'); msg.textContent = ''; saveScrRun(s); paint(); }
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
