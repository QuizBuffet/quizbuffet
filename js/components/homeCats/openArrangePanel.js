import { arrangePanelHtml } from './arrangePanelHtml.js';
import { getHomeCats } from './getHomeCats.js';
import { sortCatGroups } from './sortCatGroups.js';

// Opens or closes the arrange panel. Opening draws it fresh, rows in today's order, and scrolls it
// into view when its top is off screen.
export function openArrangePanel(open) {
  const bar = document.getElementById('hcat-bar');
  const panel = document.getElementById('hcat-panel');
  const btn = document.querySelector('.hcat-arrange');
  if (!panel) return;
  if (btn) btn.setAttribute('aria-expanded', String(open));
  if (!open) { panel.hidden = true; panel.innerHTML = ''; return; }
  const { order } = getHomeCats();
  const cats = sortCatGroups((bar._cats || []).map(c => [c]), order).map(g => g[0]);
  panel.innerHTML = arrangePanelHtml(cats, order);
  panel.hidden = false;
  bar.querySelector('.hcat-status').textContent = '';
  // The panel sits above the heading that holds the button, so focus moves into it.
  const first = panel.querySelector('select');
  if (first) first.focus({ preventScroll: true });
  if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: 'start' });
}
