// Makes the hub's "Is this rude?" warm-up slide playable: tap an answer (one try), Next, and after
// five "Try 5 more" (the next set of data/manners/warm.json, fetched the first time it is needed;
// the first five are in the page). Nothing is stored or sent, and it never touches the game's lap.
import { t } from '../../i18n/t.js';
import { ansLabel } from '../manners/ansLabel.js';
import { rudePanelHtml } from './rudePanelHtml.js';
import { warmScoreHtml } from './warmScoreHtml.js';

const SIZE = 5;

export function bindRudeWarm(box) {
  const panel = box.querySelector('.os-warm-panel');
  const score = box.querySelector('.os-warm-score');
  const live = box.querySelector('.os-warm-live');
  const first = JSON.parse(box.dataset.first);
  let all = first;
  let set = 0;
  const state = { qs: first, i: 0, right: 0, pick: null };
  const draw = sel => {
    panel.innerHTML = rudePanelHtml(state);
    score.innerHTML = warmScoreHtml(state);
    if (sel) panel.querySelector(sel)?.focus();
  };
  const again = async () => {
    if (all === first) all = await fetch('/data/manners/warm.json').then(r => (r.ok ? r.json() : first), () => first);
    set = (set + 1) % (all.length / SIZE);
    Object.assign(state, { qs: all.slice(set * SIZE, (set + 1) * SIZE), i: 0, right: 0, pick: null });
    live.textContent = '';
    draw('.os-warm-c');
  };
  panel.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.ans && state.pick == null) {
      const a = state.qs[state.i][1];
      state.pick = btn.dataset.ans;
      if (state.pick === a) state.right += 1;
      draw('.os-warm-next');
      live.textContent = `${t(state.pick === a ? 'mn.right' : 'mn.wrong')} ${t('mn.ourAnswer', { answer: ansLabel(a) })}`;
    } else if (btn.dataset.warm === 'next') {
      state.i += 1; state.pick = null; live.textContent = '';
      draw(state.i >= state.qs.length ? '.os-warm-next' : '.os-warm-c');
    } else if (btn.dataset.warm === 'again') again();
  });
  draw();
}
