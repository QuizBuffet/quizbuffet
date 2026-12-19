// Styles for the Flashcards screens, injected once on first use (the page stylesheet carries
// nothing for them). Theme tokens only: text in --text and --text-mid on --bg, the main button
// inverted (--bg on --text), borders --border-mid. The 3D flip and the card's slide-in are off
// with prefers-reduced-motion (the faces then swap at once). Only the face in view sizes the card. --flc-t is the text scale set by
// fitFlash.js; --gs-k is the game screen's zoom (tap targets divide by it to stay 44px).
const CSS = `
.flc { --flc-t: 1; display: flex; flex-direction: column; gap: 12px; max-width: 720px; margin: 0 auto; }
.flc-h { margin: 0; font-size: clamp(20px, 5.4vw, 26px); line-height: 1.25; color: var(--text); }
.flc-line { margin: 0; font-size: 15px; line-height: 1.5; color: var(--text-mid); }
.flc-strong { font-size: 17px; font-weight: 600; color: var(--text); }
.flc-counts { display: flex; gap: 8px; margin: 0; padding: 0; list-style: none; }
.flc-counts li { flex: 1; min-width: 0; padding: 8px 6px; border: 1px solid var(--border-mid); border-radius: 12px; text-align: center; }
.flc-counts b { display: block; font-size: 26px; line-height: 1.2; color: var(--text); }
.flc-counts span { font-size: 14px; color: var(--text-mid); }
.flc-how { margin: 0; padding-left: 20px; font-size: 16px; line-height: 1.5; color: var(--text); }
.flc-how li + li { margin-top: 4px; }
.flc-stage { perspective: 1400px; }
.flc-drag { position: relative; touch-action: pan-y; transition: transform 0.2s ease-out; animation: flc-in 0.22s ease-out; }
.flc-drag.flc-dragging { transition: none; }
@keyframes flc-in { from { opacity: 0; transform: translateY(10px); } }
.flc-card { position: relative; display: grid; min-height: min(60vh, 520px); border-radius: 16px; transform-style: preserve-3d; transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); cursor: pointer; outline: none; }
.flc-card:focus { outline: none; }
.flc-card.flc-flipped { transform: rotateY(180deg); }
.flc-face { grid-area: 1 / 1; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; gap: 10px; padding: 18px; border: 1.5px solid var(--border-mid); border-radius: 16px; background: var(--bg); box-shadow: 0 6px 22px rgba(0, 0, 0, 0.08); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.flc-front { transform: rotateY(0deg); }
.flc-back { transform: rotateY(180deg); }
/* Only the face in view sets the card's height; the other lies over it, so a short question is not sized by a long explanation */
.flc-card:not(.flc-flipped) .flc-back, .flc-card.flc-flipped .flc-front { position: absolute; inset: 0; overflow: hidden; }
.flc-face .question-badges { justify-content: center; }
.flc-face .badge-domain, .flc-face .badge-difficulty { margin-bottom: 0; font-size: 13px; }
.flc-face .q-code { margin: 0; font-size: calc(14px * var(--flc-t)); }
.flc-q { margin: 0; font-size: calc(clamp(18px, 4.8vw, 24px) * var(--flc-t)); line-height: 1.45; font-weight: 600; color: var(--text); text-align: center; }
.flc-q.flc-long { text-align: left; font-weight: 500; }
.flc-tap { margin: 0; font-size: 14px; color: var(--text-mid); text-align: center; }
.flc-kicker { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-mid); }
.flc-a { margin: 0; font-size: calc(clamp(17px, 4.4vw, 20px) * var(--flc-t)); line-height: 1.4; font-weight: 600; color: var(--text); }
.flc-exp { margin: 0; font-size: calc(clamp(15px, 3.9vw, 17px) * var(--flc-t)); line-height: 1.5; color: var(--text); }
.flc-badge { position: absolute; top: 12px; left: 50%; z-index: 2; padding: 4px 14px; border: 2px solid var(--text); border-radius: 999px; background: var(--bg); color: var(--text); font-size: 16px; font-weight: 700; opacity: 0; transform: translateX(-50%); pointer-events: none; }
.flc-badge-yes, .flc-badge-no { opacity: 1; }
.flc-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.flc-actions .flc-show { grid-column: 1 / -1; }
.flc-btn { display: flex; align-items: center; justify-content: center; box-sizing: border-box; min-height: calc(48px / var(--gs-k, 1)); padding: 10px 16px; border: 1.5px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 17px; font-weight: 700; line-height: 1.25; text-align: center; text-decoration: none; cursor: pointer; }
.flc-btn:is(:hover, :focus-visible) { background: var(--subtle); color: var(--text); text-decoration: none; }
.flc-btn:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.flc-btn.flc-main { border-color: var(--text); background: var(--text); color: var(--bg); }
.flc-btn.flc-main:is(:hover, :focus-visible) { background: var(--text); color: var(--bg); box-shadow: 0 0 0 3px var(--border-mid); }
[data-color="neon"] .flc a.flc-btn:hover { color: var(--text) !important; text-shadow: none; }
.flc-keys { margin: 0; font-size: 13px; line-height: 1.4; color: var(--text-mid); text-align: center; }
.flc-info { flex: none; margin-left: auto; font-size: 14px; color: var(--text-mid); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { .flc-card, .flc-drag { transition: none; } .flc-drag { animation: none; } }
`;

export function flashCss() {
  if (document.getElementById('flc-css')) return;
  const style = document.createElement('style');
  style.id = 'flc-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
