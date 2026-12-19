// Styles for Listen (inside the full-screen game frame), injected once on first use. Theme
// tokens only: text in --text or --text-mid on --bg, --text on the --subtle highlight (--text-mid
// there is 4.21:1 in terminal light), the Play button --bg on --text. Lowest measured: 5.37:1
// (terminal light), so 4.5:1 or better in all 14 theme variants. No animation.
const CSS = `
.lsn-note { margin: 0 0 8px; font-size: 14px; line-height: 1.45; color: var(--text-mid); }
.lsn-script { font-size: 16px; line-height: 1.5; color: var(--text); }
.lsn-seg { margin: 0 0 4px; padding: 6px 10px; border-radius: 8px; }
.lsn-q { margin-bottom: 8px; font-size: 17px; font-weight: 600; }
.lsn-opts { list-style: none; margin: 0 0 6px; padding: 0; }
.lsn-letter { font-weight: 700; }
.lsn-right { font-weight: 600; box-shadow: inset 3px 0 0 var(--text-mid); }
.lsn-now { background: var(--subtle); box-shadow: inset 3px 0 0 var(--text); }
.lsn-gap { color: var(--text-mid); font-weight: 600; }
.lsn-reveal { margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border-mid); }
.lsn-lbl { display: block; font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--text-mid); }
.lsn-now, .lsn-now .lsn-lbl { color: var(--text); }
.lsn-done { margin: 8px 0 12px; font-size: 17px; }
.lsn-set { margin-top: 10px; padding-top: 2px; border-top: 1px solid var(--border); }
.lsn-set summary { display: flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--text); cursor: pointer; }
.lsn-field { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 6px 0; font-size: 15px; color: var(--text); }
.lsn-field select { max-width: 62%; min-height: 40px; padding: 4px 8px; border: 1px solid var(--border-mid); border-radius: 8px; background: var(--bg); color: var(--text); font: inherit; }
.lsn-check { justify-content: flex-start; }
.lsn-check input { width: 22px; height: 22px; margin: 0; accent-color: var(--text); }
.lsn-hint { margin: 2px 0 8px; font-size: 13px; line-height: 1.45; color: var(--text-mid); }
.lsn-ctrl { flex: none; display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; max-width: 760px; margin: 0 auto; box-sizing: border-box; padding: 8px 12px 10px; border-top: 1px solid var(--border); }
.game-screen .lsn-btn, .game-screen .lsn-again { display: inline-grid; place-items: center; min-width: 52px; min-height: 52px; padding: 0; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
.game-screen .lsn-play { width: 68px; height: 68px; border-color: var(--text); background: var(--text); color: var(--bg); }
.game-screen .lsn-dk, .game-screen .lsn-again { margin-left: 4px; padding: 0 16px; }
.game-screen .lsn-again { margin: 0; min-height: 48px; }
.game-screen .lsn-dk[aria-pressed="true"] { border-color: var(--text); background: var(--subtle); }
.game-screen .lsn-btn:not(.lsn-play):is(:hover, :focus-visible):not(:disabled), .game-screen .lsn-again:is(:hover, :focus-visible) { background: var(--subtle); }
.game-screen .lsn-btn:focus-visible, .game-screen .lsn-again:focus-visible, .lsn-set summary:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.game-screen .lsn-btn:disabled { opacity: .45; cursor: default; }
@media (max-width: 380px) { .lsn-ctrl { gap: 6px; padding: 6px 8px 8px; } .game-screen .lsn-dk { padding: 0 10px; font-size: 14px; } }
`;

export function listenCss() {
  if (document.getElementById('lsn-css')) return;
  const style = document.createElement('style');
  style.id = 'lsn-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
