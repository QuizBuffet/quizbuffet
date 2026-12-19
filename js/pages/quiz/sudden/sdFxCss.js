// Sudden Death status-bar styles, injected once by initSuddenDeath: drawn hearts (full in
// --text, empty as an outline), the streak pop on a right answer, a new heart popping in and a
// broken heart shaking and falling on a heart-saved miss. Theme tokens only; motion only with
// prefers-reduced-motion: no-preference.
const CSS = `
.sd-hearts { display: inline-flex; align-items: center; }
.sd-heart-row { display: inline-flex; gap: 2px; }
.sd-heart { fill: none; stroke: var(--text-mid); stroke-width: 1.4; }
.sd-heart.is-full { fill: var(--text); stroke: var(--text); }
.sd-hearts .party-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sd-streak { display: inline-block; }
@media (prefers-reduced-motion: no-preference) {
  .sd-streak.sd-pop { animation: sd-pop 0.45s cubic-bezier(.2,.9,.3,1.5); }
  .sd-heart.is-new { animation: sd-heart-in 0.7s cubic-bezier(.2,.9,.3,1.5); }
  .sd-heart.is-broken { animation: sd-heart-break 0.9s ease-in both; }
}
@keyframes sd-pop { 0% { transform: scale(1); } 45% { transform: scale(1.35); } 100% { transform: scale(1); } }
@keyframes sd-heart-in { 0% { transform: scale(0); } 60% { transform: scale(1.5); } 100% { transform: scale(1); } }
@keyframes sd-heart-break { 0% { fill: var(--text); stroke: var(--text); transform: none; } 15% { transform: translateX(-3px) rotate(-12deg); } 30% { transform: translateX(3px) rotate(12deg); } 45% { fill: var(--text); transform: translateX(-2px); } 100% { fill: none; transform: none; } }
`;

export function sdFxCss() {
  if (document.getElementById('sd-fx-css')) return;
  const style = document.createElement('style');
  style.id = 'sd-fx-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
