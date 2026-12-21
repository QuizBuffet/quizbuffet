// Sudden Death scoreboard: the frame, the top bar and the shared pieces (labels, chips, buttons,
// glass panels, hearts). FIXED COLOURS, a documented exception like Flashcards and Make it social:
// a royal-blue table with a checkered strip under the bar, cream cards with navy ink, gold
// numbers, orange fills with navy text, a tomato call to action with white text. The same in
// every colour theme, light and dark. Theme tokens are restated inside so shared pieces (the exit
// dialog, Report) read on it. Motion only with prefers-reduced-motion: no-preference.
export const SDB_FRAME_CSS = `
.game-screen.sdb-table { --sb-ink: #1c2947; --sb-mut: #555b6a; --sb-cream: #f6efdf; --sb-rule: #e2d6bd; --sb-text: #f7efdd; --sb-soft: #dbe2f1; --sb-gold: #fad06a; --sb-or: #f0a030; --sb-tom: #c93c1f; --sb-red: #a8341a; --sb-green: #2b7347; --sb-edge: rgba(255, 255, 255, 0.5);
  --text: #f7efdd; --text-mid: #dbe2f1; --bg: #1d2f69; --subtle: #2a4590; --surface: #24418f; --border: rgba(255, 255, 255, 0.2); --border-mid: rgba(255, 255, 255, 0.45); --link: #fad06a;
  color-scheme: dark; color: var(--sb-text); background-color: #26438f;
  background-image: radial-gradient(70vmax 40vmax at 50% -12%, rgba(76, 112, 196, 0.3), transparent 70%), linear-gradient(180deg, #2c4a9c 0%, #26438f 45%, #1c2e69 100%); }
.sdb-table .gs-bar { position: relative; max-width: none; min-height: 72px; margin-bottom: 8px; padding: 10px 28px; gap: 16px; border: 0; }
.sdb-table .gs-bar::after { content: ''; position: absolute; left: 0; right: 0; bottom: -8px; height: 8px; background: linear-gradient(90deg, #ece2cc 50%, #0f1a3d 50%) 0 0 / 12px 8px; }
.sdb-table .gs-info { gap: 24px; flex-wrap: nowrap; color: var(--sb-soft); }
.sdb-table .gs-exit { order: 2; min-height: 46px; padding: 6px 20px; border: 1.5px solid var(--sb-edge); background: transparent; color: var(--sb-text); }
.sdb-table .gs-exit svg { display: none; }
.sdb-table .gs-exit:is(:hover, :focus-visible) { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.sdb-table .gs-exit:focus-visible { outline-color: #fff; }
.sdb-table .gs-dialog { background: #1d2f69; color: #f7efdd; border-color: rgba(255, 255, 255, 0.4); }
.sdb-brand { display: flex; align-items: baseline; gap: 12px; min-width: 0; flex: 0 1 auto; color: var(--sb-text); }
.sdb-logo { flex: none; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 22px; }
.sdb-slash { flex: none; color: var(--sb-soft); font-size: 18px; }
.sdb-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 700; color: var(--sb-soft); }
.sdb-ptitle { display: none; }
.sdb-stats { flex: none; display: flex; align-items: center; margin: 0 auto; }
.sdb-stats:empty { display: none; }
.sdb-st { display: flex; align-items: center; gap: 10px; }
.sdb-st-n { font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 44px; line-height: 1; color: var(--sb-gold); font-variant-numeric: lining-nums; display: inline-block; }
.sdb-st-l { display: flex; flex-direction: column; font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--sb-soft); line-height: 1.3; }
.sdb-st-rec { font-size: 14px; letter-spacing: 0; text-transform: none; color: var(--sb-text); }
.sdb-st-h, .sdb-st-t { display: flex; align-items: center; gap: 10px; margin-left: 24px; padding-left: 24px; border-left: 1px solid rgba(255, 255, 255, 0.25); min-height: 40px; }
.sdb-tierpill { padding: 7px 16px; border: 1.5px solid var(--sb-edge); border-radius: 999px; font-size: 13px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--sb-text); }
.sdb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

.gs-fit.sdb-box { zoom: 1; --gs-k: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 0; }
.sdb-box > .sdb-root { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.sdb-empty { margin: 24px; font-size: 17px; color: var(--sb-text); }
.sdb-table a { color: var(--sb-text); }
.sdb-lab { margin: 0; font-size: 12px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sb-soft); }
.sdb-chip { align-self: flex-start; width: fit-content; margin: 0; padding: 7px 15px; border-radius: 999px; background: var(--sb-tom); color: #fff; font-size: 13px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.sdb-chip-gold { background: var(--sb-or); color: var(--sb-ink); }
.sdb-glass { margin: 0; padding: 20px 22px; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 18px; background: rgba(255, 255, 255, 0.07); }
.sdb-cap { margin: 12px 0 0; font-size: 14px; line-height: 1.45; color: var(--sb-soft); }
.sdb-cta { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 60px; padding: 0 32px; border: 0; border-radius: 999px; background: var(--sb-tom); color: #fff; font-family: inherit; font-size: 19px; font-weight: 800; cursor: pointer; box-shadow: 0 10px 24px rgba(10, 18, 48, 0.35); }
.sdb-cta:is(:hover, :focus-visible) { background: #b5351a; }
.sdb-pillbtn { display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 56px; padding: 0 26px; border: 1.5px solid var(--sb-edge); border-radius: 999px; background: transparent; color: var(--sb-text); font-family: inherit; font-size: 17px; font-weight: 800; text-decoration: none; cursor: pointer; }
.sdb-pillbtn:is(:hover, :focus-visible):not(:disabled) { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.sdb-alt { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.sdb-table :is(.sdb-cta, .sdb-pillbtn, .sdb-alt, .sdb-tile, .sdb-flag, .sdb-share a):focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.sdb-hearts { display: inline-flex; align-items: center; gap: 3px; }
.sdb-heart { fill: rgba(15, 26, 61, 0.35); stroke: #0f1a3d; stroke-width: 1.4; }
.sdb-heart.is-full { fill: #ff8a6b; stroke: #ffe1d8; }
[data-color="neon"] .sdb-table :is(h1, h2, p) { text-shadow: none; animation: none; }
[data-color="neon"] .sdb-table :is(.sdb-h, .sdb-band) { color: var(--sb-text) !important; }
[data-color="neon"] .sdb-table .sdb-lab { color: var(--sb-soft) !important; }
[data-color="neon"] .sdb-table .sdb-qend .sdb-lab { color: var(--sb-mut) !important; }
[data-color="neon"] .sdb-table a:hover { color: inherit !important; text-shadow: none; }
@media (prefers-reduced-motion: no-preference) {
  .sdb-st-n.sdb-pop { animation: sdb-pop 0.45s cubic-bezier(.2,.9,.3,1.5); }
  .sdb-heart.is-new { animation: sdb-heart-in 0.7s cubic-bezier(.2,.9,.3,1.5); }
  .sdb-heart.is-broken { animation: sdb-heart-break 0.9s ease-in both; }
}
@keyframes sdb-pop { 45% { transform: scale(1.35); } }
@keyframes sdb-heart-in { 0% { transform: scale(0); } 60% { transform: scale(1.5); } 100% { transform: scale(1); } }
@keyframes sdb-heart-break { 0% { fill: #ff8a6b; transform: none; } 15% { transform: translateX(-3px) rotate(-12deg); } 30% { transform: translateX(3px) rotate(12deg); } 45% { fill: #ff8a6b; transform: translateX(-2px); } 100% { transform: none; } }
@media (max-width: 899px) {
  .sdb-table .gs-bar { min-height: 64px; padding: 8px 14px; }
  .sdb-table .gs-exit { order: -1; width: 46px; height: 46px; padding: 0; }
  .sdb-table .gs-exit svg { display: block; width: 16px; height: 16px; }
  .sdb-table .gs-exit span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .sdb-brand { display: none; }
  .sdb-ptitle { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; max-width: calc(100% - 190px); text-align: center; line-height: 1.2; }
  .sdb-pname { font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 21px; color: var(--sb-text); white-space: nowrap; }
  .sdb-psub { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 700; color: var(--sb-soft); }
  .sdb-stats { margin: 0 0 0 auto; }
  .sdb-st-h, .sdb-st-t, .sdb-st-rec { display: none; }
  .sdb-st-n { font-size: 38px; }
  .sdb-st { gap: 6px; }
  .sdb-st-l { max-width: 4.6em; font-size: 10.5px; letter-spacing: 0.08em; }
  .sdb-ptitle { max-width: calc(100% - 200px); }
}
`;
