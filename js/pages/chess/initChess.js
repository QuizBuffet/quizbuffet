// Entry for the static /skills/chess/ page (scripts/build-chess.mjs). The build drew the lesson
// list for a new visitor (buttons disabled); this fills it from qb_chess and makes it work, or
// goes back into the lesson a reload interrupted. See "Chess lessons" in CLAUDE.md.
import { getChess } from './getChess.js';
import { renderChess } from './renderChess.js';
import { bindChess } from './bindChess.js';
import { takeGame } from './keepGame.js';
import { resumeGame } from './resumeGame.js';

function initChess() {
  const root = document.getElementById('ch-app');
  if (!root) return;
  const ctx = { root, store: getChess(), view: 'home', g: null, timer: 0 };
  bindChess(ctx);
  const kept = takeGame();
  if (kept && resumeGame(ctx, kept)) return;
  renderChess(ctx, 'none');
}

initChess();
