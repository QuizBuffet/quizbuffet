// Fits a flashcard screen without a scroll: finds the largest text scale (--flc-t on the .flc
// root, between MIN and 1) at which the game screen's own zoom (fitGameScreen) still fits, so
// long stems and explanations get smaller text first. Only past MIN does the frame scroll.
import { fitGameScreen } from '../../../components/gameScreen/fitGameScreen.js';

const MIN = 0.72;

export function fitFlash(gs) {
  const root = gs.box.querySelector('.flc');
  if (!root) return;
  const fits = k => {
    root.style.setProperty('--flc-t', String(k));
    fitGameScreen(gs.body);
    return !gs.body.classList.contains('gs-scroll') && Number(gs.body.style.getPropertyValue('--gs-k')) >= 0.9;
  };
  if (fits(1)) return;
  let lo = MIN;
  let hi = 1;
  if (!fits(MIN)) { root.style.setProperty('--flc-t', String(MIN)); fitGameScreen(gs.body); return; }
  for (let i = 0; i < 5; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) lo = mid; else hi = mid;
  }
  fits(lo);
}
