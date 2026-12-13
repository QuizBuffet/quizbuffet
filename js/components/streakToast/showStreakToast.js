import { t } from '../../i18n/t.js';

const CORRECT_MILESTONES = [5, 10, 15, 20, 25, 30, 35, 40, 50];
const WRONG_MILESTONES = [5, 10, 15, 20, 25];

// Fixed lines at the milestones, a tens line, then the generic line (all in js/i18n).
function streakMessage(n, type) {
  const fixed = type === 'correct' ? CORRECT_MILESTONES : WRONG_MILESTONES;
  if (fixed.includes(n)) return t(`streak.${type}.${n}`);
  return t(`streak.${type}.${n % 10 === 0 ? 'tens' : 'other'}`, { n });
}

let timer = null;

export function showStreakToast(streak, type) {
  const msg = streakMessage(streak, type === 'correct' ? 'correct' : 'wrong');

  let el = document.getElementById('streak-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'streak-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }

  el.textContent = msg;
  el.className = `streak-toast streak-toast--${type} streak-toast--show`;

  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    el.classList.remove('streak-toast--show');
  }, 3000);
}
