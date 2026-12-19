// Styles for the Word Scramble screens, injected once on first use (the page stylesheet carries
// nothing for them). Class prefix scr-. Theme tokens only: text --text, --text-mid on --bg only;
// letter tiles --text on --scr-tile (--accent mixed 12% into --bg); filled slots --text on --bg with
// a --text-mid underline; hint-locked slots --text on --subtle; a solved word and the main button
// --bg on --text; links --scr-link (--link mixed 20% toward --text). Slot width follows the
// longest word of the term (--scr-n) through a container query unit, so a 12-letter word fits a
// 360px phone. Tile pop and the wrong-answer shake run only with prefers-reduced-motion:
// no-preference. Tap targets divide by the game frame's zoom (--gs-k) to stay 44px.
const CSS = `
.scr { --scr-tile: color-mix(in srgb, var(--accent) 12%, var(--bg)); --scr-link: color-mix(in srgb, var(--link) 80%, var(--text)); max-width: 640px; margin: 0 auto; color: var(--text); }
.scr a { color: var(--scr-link); }
.scr-h { margin: 6px 0 10px; font-size: 1.35rem; line-height: 1.3; color: var(--text); }
.scr-p { margin: 0 0 10px; font-size: 1rem; line-height: 1.5; color: var(--text); }
.scr-note { margin: 0 0 10px; font-size: 0.95rem; line-height: 1.5; color: var(--text-mid); }
.scr-how { margin: 0 0 14px; padding-left: 1.3em; font-size: 1rem; line-height: 1.5; color: var(--text); }
.scr-how li { margin-bottom: 6px; }
.scr-clue-k { margin: 4px 0 2px; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-mid); }
.scr-clue { margin: 0 0 14px; font-size: 1.15rem; line-height: 1.45; color: var(--text); }
.scr-slots { container-type: inline-size; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 18px; margin: 0 0 8px; }
.scr-w { --scr-s: min(42px, calc((100cqi - (var(--scr-n) - 1) * 4px) / var(--scr-n))); display: flex; gap: 4px; }
.scr-slot, .scr-fix { box-sizing: border-box; width: var(--scr-s); height: calc(46px / var(--gs-k, 1)); display: inline-flex; align-items: center; justify-content: center; padding: 0; font-family: inherit; font-size: calc(var(--scr-s) * 0.55); font-weight: 800; color: var(--text); }
.scr-slot { border: 0; border-bottom: 3px solid var(--text-mid); border-radius: 6px 6px 2px 2px; background: var(--bg); cursor: pointer; }
.scr-slot:disabled { cursor: default; }
.scr-slot.scr-lock { background: var(--subtle); border-bottom-color: var(--text); }
.scr-slot:focus-visible, .scr-tile:focus-visible, .scr-btn:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.scr-fix { width: auto; min-width: calc(var(--scr-s) * 0.5); color: var(--text); }
.scr-solved .scr-slot { background: var(--text); color: var(--bg); border-bottom-color: var(--text); }
.scr-skipped .scr-slot { background: var(--subtle); color: var(--text); border-bottom-style: dashed; }
.scr-msg { min-height: 1.5em; margin: 0 0 8px; text-align: center; font-size: 0.95rem; line-height: 1.5; color: var(--text); }
.scr-pool { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0 0 12px; }
.scr-tile { box-sizing: border-box; min-width: calc(46px / var(--gs-k, 1)); height: calc(48px / var(--gs-k, 1)); padding: 0 6px; border: 1px solid var(--border-mid); border-radius: 9px; background: var(--scr-tile); box-shadow: 0 3px 0 var(--border-mid); color: var(--text); font-family: inherit; font-size: 1.35rem; font-weight: 800; cursor: pointer; touch-action: manipulation; }
.scr-tile:hover { border-color: var(--text-mid); }
.scr-tile:disabled { background: transparent; box-shadow: none; border-style: dashed; color: transparent; cursor: default; }
.scr-tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.scr-btn { min-height: calc(44px / var(--gs-k, 1)); padding: 8px 16px; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 0.98rem; font-weight: 600; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }
.scr-btn:hover { background: var(--subtle); }
.scr-btn:disabled { cursor: default; color: var(--text-mid); background: var(--bg); }
.scr-main { border-color: var(--text); background: var(--text); color: var(--bg); font-size: 1.05rem; padding: 10px 22px; }
.scr-main:hover { background: var(--text); color: var(--bg); }
.scr-after { margin: 6px 0 0; padding: 12px 14px; border: 1px solid var(--border-mid); border-radius: 12px; }
.scr-after .scr-term { margin: 0 0 4px; font-size: 1.15rem; font-weight: 800; color: var(--text); }
.scr-pts { margin: 0 0 8px; font-weight: 700; color: var(--text); }
.scr-after .scr-tools { justify-content: flex-start; margin-top: 10px; }
.scr-big { margin: 4px 0; font-size: 2.6rem; font-weight: 800; line-height: 1.1; color: var(--text); }
.scr-list { margin: 8px 0 14px; padding: 0; list-style: none; border-top: 1px solid var(--border); }
.scr-list li { padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 0.95rem; line-height: 1.45; color: var(--text); }
.scr-list b { margin-right: 6px; }
.scr-list .scr-r { float: right; margin-left: 10px; font-weight: 700; color: var(--text); }
.scr-start { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 6px 0 10px; }
.scr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.scr-stat { white-space: nowrap; }
.scr-stat b { color: var(--text); }
@media (prefers-reduced-motion: no-preference) {
  .scr-slot.scr-pop { animation: scr-pop 0.16s ease-out; }
  .scr-slots.scr-wrong .scr-w { animation: scr-shake 0.36s ease-in-out; }
  .scr-solved .scr-slot { transition: background-color 0.25s, color 0.25s; }
}
@keyframes scr-pop { from { transform: scale(0.8); } }
@keyframes scr-shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
.scr-slots.scr-wrong .scr-slot { border-bottom-style: dashed; }
[data-color="neon"] .scr a:is(:hover, :focus-visible) { color: var(--text) !important; text-shadow: none; }
[data-color="neon"] .scr a.scr-btn:is(:hover, :focus-visible) { color: var(--text) !important; }
`;

export function scrambleCss() {
  if (document.getElementById('scr-css')) return;
  const style = document.createElement('style');
  style.id = 'scr-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
