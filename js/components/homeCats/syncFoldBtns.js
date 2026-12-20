import { foldState } from './foldState.js';

// Shows or hides "Collapse all" and "Expand all" after a single section was toggled.
export function syncFoldBtns() {
  const { anyOpen, anyClosed } = foldState();
  const c = document.querySelector('.hcat-fold[data-fold="collapse"]');
  const x = document.querySelector('.hcat-fold[data-fold="expand"]');
  if (c) c.hidden = !anyOpen;
  if (x) x.hidden = !anyClosed;
}
