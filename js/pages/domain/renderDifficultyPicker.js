// Difficulty filter: persists choice to localStorage so it survives across visits
import { t } from '../../i18n/t.js';

const KEY = 'qb_difficulty';
const LEVELS = ['easy', 'medium', 'hard'];

export function renderDifficultyPicker() {
  const el = document.getElementById('difficulty-picker');
  if (!el) return;

  const saved = localStorage.getItem(KEY); // null = All

  function render() {
    const current = localStorage.getItem(KEY);
    const btns = LEVELS.map(l =>
      `<button class="ssp-btn${current === l ? ' active' : ''}" data-val="${l}">${t(`difficulty.pick.${l}`)}</button>`
    ).join(' · ');
    el.innerHTML = `<span class="ssp-label">${t('difficulty.label')}</span> ${btns} · <button class="ssp-btn${!current ? ' active' : ''}" data-val="">${t('common.all')}</button>`;

    el.querySelectorAll('.ssp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val;
        if (val) localStorage.setItem(KEY, val);
        else localStorage.removeItem(KEY);
        render();
      });
    });
  }

  render();
}
