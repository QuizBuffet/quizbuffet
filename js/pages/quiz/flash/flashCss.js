// Styles for the Flashcards screens, injected once on first use (the page stylesheet carries
// nothing for them). The screens fill the game frame (.flc-box: no zoom, full height): on a card,
// a thin round progress bar, the card as the top of a small deck (flex fill, up to two cards
// peeking out below), then the buttons pinned at the bottom. Each face's .flc-in centres short
// content and scrolls long content inside the card (a fade at its bottom edge while more is
// below). --flc-t is the text scale set per box by fitFlash.js (1 up to 1.55 on a phone, 2 on a big screen). Theme tokens
// only: text --text, and --text-mid on --bg only; links --link mixed 20% toward --text; chips
// --text on --subtle; the main button and the answer letter --bg on --text; the swipe tint
// mixes --correct-bg or --wrong-bg into the inner panel (--flc-panel). Each card looks like one
// from a deck: a patterned frame band (front: a diamond lattice, back: offset dots, both --accent
// mixed into --bg) around a plain inner panel with a faint linen weave (--text at 2.5%) where all
// text sits, a double rule inside the band, and corner indexes (front: one to four diamonds for
// the difficulty, back: the right letter), the bottom one turned 180 degrees. The cards peeking
// under it show a card-back diamond check. Flip, slide-in and swipe snap are off with
// prefers-reduced-motion.
const CSS = `
.gs-fit.flc-box { zoom: 1; height: 100%; display: flex; flex-direction: column; padding: 10px 14px 12px; }
.flc-box > .flc-root { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.flc { --flc-band: 9px; --flc-base: color-mix(in srgb, var(--accent) 16%, var(--bg)); --flc-line: color-mix(in srgb, var(--accent) 70%, var(--bg)); --flc-rule: color-mix(in srgb, var(--accent) 60%, var(--bg)); --flc-rule2: color-mix(in srgb, var(--accent) 35%, var(--bg)); --flc-d1: color-mix(in srgb, var(--accent) 60%, var(--bg)); --flc-d2: color-mix(in srgb, var(--accent) 22%, var(--bg)); --flc-linen: repeating-linear-gradient(0deg, color-mix(in srgb, var(--text) 2.5%, transparent) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, color-mix(in srgb, var(--text) 1.5%, transparent) 0 1px, transparent 1px 3px); }
@media (min-width: 768px) and (min-height: 700px) { .flc { --flc-band: 13px; } }
.flc { --flc-t: 1; flex: 1; min-height: 0; width: 100%; max-width: 680px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
.flc-in { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; }
.flc-mid { margin-block: auto; display: flex; flex-direction: column; }
.flc-in.flc-more { -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 56px), transparent); mask-image: linear-gradient(to bottom, black calc(100% - 56px), transparent); }
.flc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

.flc-prog { flex: none; height: 6px; border-radius: 999px; background: var(--subtle); overflow: hidden; }
.flc-prog span { display: block; height: 100%; border-radius: inherit; background: var(--accent); transition: width 0.3s ease-out; }
.flc-stage { flex: 1; min-height: 0; position: relative; perspective: 1600px; }
.flc-left-1, .flc-left-2 { margin-bottom: 15px; }
.flc-left-2 { margin-bottom: 28px; }
.flc-under { position: absolute; inset: 0; box-sizing: border-box; border: 3px solid var(--bg); border-radius: 22px; background: conic-gradient(from 45deg, var(--flc-d1) 25%, var(--flc-d2) 0 50%, var(--flc-d1) 0 75%, var(--flc-d2) 0) 0 0 / 12px 12px padding-box, var(--bg); box-shadow: 0 0 0 1.5px var(--border-mid); transform-origin: 50% 100%; transform: translateY(14px) scale(0.955); }
.flc-left-2 .flc-under:first-child { transform: translateY(27px) scale(0.91); }
.flc-drag { position: absolute; inset: 0; z-index: 1; touch-action: pan-y; transition: transform 0.2s ease-out; animation: flc-in 0.24s ease-out; }
.flc-drag.flc-dragging { transition: none; }
@keyframes flc-in { from { transform: translateY(14px) scale(0.965); } }
.flc-card { position: relative; height: 100%; border-radius: 22px; transform-style: preserve-3d; transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); cursor: pointer; outline: none; }
.flc-card:focus { outline: none; }
.flc-card.flc-flipped { transform: rotateY(180deg); }
.flc-face { --flc-panel: var(--bg); --flc-edge: var(--border-mid); position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; border: var(--flc-band) solid transparent; border-radius: 22px; background: var(--flc-linen) padding-box, linear-gradient(var(--flc-panel), var(--flc-panel)) padding-box, var(--flc-pattern) border-box; background-color: var(--flc-base); box-shadow: 0 0 0 1.5px var(--flc-edge), inset 0 0 0 1.5px var(--flc-rule), inset 0 0 0 4px var(--flc-panel), inset 0 0 0 5px var(--flc-rule2), 0 12px 32px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.06); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.flc-front { transform: rotateY(0deg); --flc-pattern: repeating-linear-gradient(45deg, var(--flc-line) 0 1.2px, transparent 1.2px 7px), repeating-linear-gradient(-45deg, var(--flc-line) 0 1.2px, transparent 1.2px 7px); }
.flc-back { transform: rotateY(180deg); padding-top: 20px; --flc-pattern: radial-gradient(circle, var(--flc-line) 1.3px, transparent 1.9px) 0 0 / 7px 7px, radial-gradient(circle, var(--flc-line) 1.3px, transparent 1.9px) 3.5px 3.5px / 7px 7px; }
.flc-back::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 24px; border-radius: calc(22px - var(--flc-band)) calc(22px - var(--flc-band)) 0 0; background: linear-gradient(var(--accent) 0 6px, transparent 6px); pointer-events: none; }
.flc-idx { position: absolute; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; box-sizing: border-box; width: 22px; padding: 5px 0; border-radius: 7px; background: var(--flc-panel); box-shadow: 0 0 0 1px var(--flc-rule); color: var(--text); font-size: 1rem; font-weight: 800; line-height: 1; pointer-events: none; }
.flc-idx i { width: 6px; height: 6px; background: var(--accent); transform: rotate(45deg); }
.flc-idx-a { top: calc(2px - var(--flc-band)); left: calc(2px - var(--flc-band)); }
.flc-idx-b { bottom: calc(2px - var(--flc-band)); right: calc(2px - var(--flc-band)); transform: rotate(180deg); }
.flc-back .flc-idx-a { top: 8px; }

.flc-chips { flex: none; display: flex; padding-inline: 12px; flex-wrap: wrap; justify-content: center; gap: 8px; min-width: 0; }
.flc-chip { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; box-sizing: border-box; padding: 5px 12px; border-radius: 999px; background: var(--subtle); color: var(--text); font-size: 0.82rem; font-weight: 700; line-height: 1.3; letter-spacing: 0.05em; text-transform: uppercase; white-space: nowrap; }
.flc-chip.flc-chip-dom { display: inline-block; overflow: hidden; text-overflow: ellipsis; font-weight: 600; letter-spacing: 0; text-transform: none; }
.flc-meter { display: inline-flex; align-items: flex-end; gap: 2px; height: 12px; }
.flc-meter i { width: 4px; border-radius: 2px; background: currentColor; opacity: 0.25; }
.flc-meter i:nth-child(1) { height: 6px; } .flc-meter i:nth-child(2) { height: 8px; } .flc-meter i:nth-child(3) { height: 10px; } .flc-meter i:nth-child(4) { height: 12px; }
.flc-meter i.on { opacity: 1; }
.flc-q { margin: 0; font-size: calc(1.3rem * var(--flc-t)); line-height: 1.35; font-weight: 650; color: var(--text); text-align: center; text-wrap: balance; overflow-wrap: anywhere; }
.flc-q.flc-long { text-align: left; font-weight: 500; line-height: 1.45; text-wrap: pretty; }
.flc-face .q-code { margin: 14px 0 0; font-size: calc(0.95rem * var(--flc-t)); }
.flc-tap { flex: none; display: flex; align-items: center; justify-content: center; gap: 6px; margin: 0; font-size: 0.95rem; color: var(--text-mid); }
.flc-head { flex: none; display: flex; align-items: center; justify-content: center; gap: 12px; padding-inline: 12px; }
.flc-letter { flex: none; display: inline-grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; background: var(--text); color: var(--bg); font-size: 1.2rem; font-weight: 800; }
.flc-kicker { margin: 0; font-size: 0.9rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-mid); }
.flc-a { margin: 0; font-size: calc(1.25rem * var(--flc-t)); line-height: 1.35; font-weight: 700; color: var(--text); overflow-wrap: anywhere; }
.flc-exp { margin: 14px 0 0; padding-top: 14px; border-top: 1px solid var(--border-mid); font-size: calc(1.1rem * (0.4 + 0.6 * var(--flc-t))); line-height: 1.55; color: var(--text); overflow-wrap: anywhere; }

.flc-drag[data-swipe="yes"] .flc-face { --flc-panel: color-mix(in srgb, var(--correct-bg) calc(var(--flc-sw, 0) * 100%), var(--bg)); }
.flc-drag[data-swipe="no"] .flc-face { --flc-panel: color-mix(in srgb, var(--wrong-bg) calc(var(--flc-sw, 0) * 100%), var(--bg)); }
.flc-drag[data-swipe] .flc-face { --flc-edge: var(--text); }
.flc-badge { position: absolute; top: 26px; z-index: 2; padding: 6px 16px; border: 3px solid var(--text); border-radius: 12px; background: var(--bg); color: var(--text); font-size: 1.3rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; opacity: 0; pointer-events: none; }
.flc-badge-yes { left: 18px; transform: rotate(-10deg); opacity: var(--flc-sw, 0); }
.flc-badge-no { right: 18px; transform: rotate(10deg); opacity: var(--flc-sw, 0); }
.flc-badge.flc-far { opacity: 1; border-width: 4px; }

.flc-actions { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.flc-actions .flc-show { grid-column: 1 / -1; }
.flc-btn { display: flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; min-height: 56px; padding: 10px 18px; border: 2px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 1.15rem; font-weight: 700; line-height: 1.25; text-align: center; text-decoration: none; cursor: pointer; }
.flc-btn:is(:hover, :focus-visible) { background: var(--subtle); color: var(--text); text-decoration: none; }
.flc-btn:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.flc-btn.flc-main { border-color: var(--text); background: var(--text); color: var(--bg); }
.flc-btn.flc-main:is(:hover, :focus-visible) { background: var(--text); color: var(--bg); box-shadow: 0 0 0 4px var(--border-mid); }
.flc-line a { color: color-mix(in srgb, var(--link) 80%, var(--text)); }
[data-color="neon"] .flc a:hover { color: var(--text) !important; text-shadow: none; }
.flc-keys { flex: none; margin: 0; font-size: 0.85rem; line-height: 1.4; color: var(--text-mid); text-align: center; }
.flc-info { flex: none; margin-left: auto; font-size: 14px; color: var(--text-mid); white-space: nowrap; }

.flc-page { gap: 14px; }
.flc-page .flc-mid { gap: calc(16px * var(--flc-t)); padding: 4px 2px; }
.flc-h { margin: 0; font-size: calc(1.55rem * var(--flc-t)); line-height: 1.2; color: var(--text); text-wrap: balance; }
.flc-line { margin: 0; font-size: calc(1.05rem * var(--flc-t)); line-height: 1.5; color: var(--text-mid); }
.flc-strong { font-weight: 600; color: var(--text); }
.flc-counts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0; padding: 0; list-style: none; }
.flc-counts li { min-width: 0; padding: calc(12px * var(--flc-t)) 6px; border: 1.5px solid var(--border-mid); border-radius: 18px; text-align: center; }
.flc-counts b { display: block; font-size: calc(2.3rem * var(--flc-t)); line-height: 1.1; font-weight: 800; color: var(--text); font-variant-numeric: tabular-nums; }
.flc-counts span { display: block; margin-top: 2px; font-size: calc(0.95rem * var(--flc-t)); line-height: 1.3; color: var(--text-mid); }
.flc-how { display: flex; flex-direction: column; gap: calc(10px * var(--flc-t)); margin: 0; padding: 0; list-style: none; counter-reset: flc; }
.flc-how li { position: relative; padding-left: calc(2.4em); font-size: calc(1.05rem * var(--flc-t)); line-height: 1.45; color: var(--text); counter-increment: flc; }
.flc-how li::before { content: counter(flc); position: absolute; left: 0; top: -0.05em; display: grid; place-items: center; width: 1.7em; height: 1.7em; border-radius: 50%; background: var(--subtle); color: var(--text); font-size: 0.9em; font-weight: 800; }
.flc-score { display: flex; align-items: baseline; justify-content: center; gap: 8px; margin: 0; color: var(--text); font-variant-numeric: tabular-nums; }
.flc-score b { font-size: calc(4rem * var(--flc-t)); line-height: 1; font-weight: 800; }
.flc-score span { font-size: calc(1.8rem * var(--flc-t)); font-weight: 700; color: var(--text-mid); }
.flc-bar { height: 10px; border-radius: 999px; background: var(--subtle); overflow: hidden; }
.flc-bar span { display: block; height: 100%; border-radius: inherit; background: var(--accent); }
.flc-done .flc-h, .flc-done .flc-strong { text-align: center; }
.flc-foot { flex: none; display: flex; flex-direction: column; gap: 10px; }
.flc-foot .flc-line { text-align: center; font-size: 1.05rem; }
@media (prefers-reduced-motion: reduce) { .flc-card, .flc-drag, .flc-prog span { transition: none; } .flc-drag { animation: none; } }
`;

export function flashCss() {
  if (document.getElementById('flc-css')) return;
  const style = document.createElement('style');
  style.id = 'flc-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
