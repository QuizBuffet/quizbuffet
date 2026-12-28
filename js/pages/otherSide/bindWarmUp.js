// Makes the hub's mental math warm-up playable: tap an answer (one try per question), Next, and
// after five "Try 5 more" with a new set. Nothing is stored or sent; the live line under the box
// says right or not quite for screen readers.
import { t } from '../../i18n/t.js';
import { money } from './money.js';
import { warmSet } from './warmSet.js';
import { warmPanelHtml } from './warmPanelHtml.js';
import { warmScoreHtml } from './warmScoreHtml.js';

export function bindWarmUp(box) {
  const panel = box.querySelector('.os-warm-panel');
  const score = box.querySelector('.os-warm-score');
  const live = box.querySelector('.os-warm-live');
  let set = 1;
  const state = { qs: warmSet(set), i: 0, right: 0, pick: null };
  const draw = focusSel => {
    panel.innerHTML = warmPanelHtml(state);
    score.innerHTML = warmScoreHtml(state);
    if (focusSel) panel.querySelector(focusSel)?.focus();
  };
  panel.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.cents && state.pick == null) {
      const q = state.qs[state.i];
      state.pick = Number(btn.dataset.cents);
      if (state.pick === q.answer) state.right++;
      draw('.os-warm-next');
      live.textContent = state.pick === q.answer ? t('os.warmRight') : t('os.warmWrong', { answer: money(q.answer) });
    } else if (btn.dataset.warm === 'next') {
      state.i++; state.pick = null; live.textContent = '';
      draw(state.i >= state.qs.length ? '.os-warm-next' : '.os-warm-c');
    } else if (btn.dataset.warm === 'again') {
      set++; Object.assign(state, { qs: warmSet(set), i: 0, right: 0, pick: null });
      live.textContent = ''; draw('.os-warm-c');
    }
  });
  draw();
}
