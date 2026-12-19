// Styles for the full-screen game frame (openGameScreen.js), injected once on first use so the
// page stylesheet carries nothing for it. Theme tokens only. While html.gs-lock is set, every
// page block except the game (nav, footer, side tabs, search pill, toasts) is display:none, so
// the document has nothing to scroll; the cookie banner stays above the game. --gs-k is the
// fit scale set by fitGameScreen.js (zoom on .gs-fit), and tap targets divide by it to stay 44px.
// A game inside a static page (#seo-static, /daily/) keeps its own ancestors shown (:has).
const CSS = `
html.gs-lock, html.gs-lock body { overflow: hidden !important; overscroll-behavior: none; }
html.gs-lock body > :not(#main-content):not(#qb-consent):not(script):not(style) { display: none !important; }
html.gs-lock #main-content > :not(#app):not(:has(.game-screen)), html.gs-lock #app > :not(.game-screen) { display: none !important; }
html.gs-lock #seo-static > :not(.game-screen):not(:has(.game-screen)), html.gs-lock #daily-app > :not(.game-screen) { display: none !important; }
.game-screen { position: fixed; top: 0; left: 0; right: 0; height: 100vh; height: 100dvh; z-index: 9000; max-width: none; margin: 0; display: flex; flex-direction: column; box-sizing: border-box; padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); background: var(--bg); color: var(--text); overscroll-behavior: contain; }
.gs-bar { flex: none; display: flex; align-items: center; gap: 10px; width: 100%; max-width: 760px; margin: 0 auto; box-sizing: border-box; padding: 6px 12px; border-bottom: 1px solid var(--border); }
.gs-info { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px 12px; flex-wrap: wrap; font-size: 14px; line-height: 1.35; color: var(--text-mid); }
.gs-title { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); font-weight: 600; }
.gs-exit { flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; min-width: 44px; padding: 6px 14px; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
.gs-exit svg { flex: none; }
.gs-exit:is(:hover, :focus-visible) { background: var(--subtle); border-color: var(--text-mid); }
.gs-exit:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.gs-body { flex: 1; min-height: 0; overflow: hidden; width: 100%; }
.gs-body.gs-scroll { overflow-y: auto; -webkit-overflow-scrolling: touch; }
.gs-fit { zoom: var(--gs-k, 1); max-width: 760px; margin: 0 auto; box-sizing: border-box; padding: 8px 14px 12px; }
@media (min-width: 1024px) { .gs-bar, .gs-fit { max-width: 980px; } }
.gs-pin .gs-fit { display: flex; flex-direction: column; }
.gs-pin .gs-fit > *, .gs-pin .gs-col > * { flex: none; }
.gs-pin .gs-col, .gs-pin .gs-shrink { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
.gs-pin .gs-shrink { display: block; overflow-y: auto; overscroll-behavior: contain; padding-bottom: 6px; margin-bottom: 8px; border-bottom: 1px solid var(--border-mid); }
.game-screen .answer-btn, .game-screen .next-btn, .game-screen .sd-tool, .game-screen .party-cell, .game-screen .party-x, .game-screen .party-opt, .game-screen .party-link-btn, .game-screen .sd-timer-opt, .game-screen .party-input { min-height: calc(44px / var(--gs-k, 1)); }

.gs-bar #quiz-meta { margin: 0; flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; font-size: 14px; line-height: 1.35; }
.gs-bar .sd-name { width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); font-weight: 600; }
.gs-bar .sd-stats { gap: 2px 12px; }
.gs-bar .sd-note { width: auto; }
.gs-bar #question-timer { flex: none; margin: 0; min-height: 0; font-size: 15px; color: var(--text); }
.gs-bar #question-timer:empty { display: none; }
.game-screen .question-header { margin-bottom: 4px; align-items: center; gap: 8px; }
.game-screen .question-badges { flex-wrap: nowrap; min-width: 0; overflow: hidden; }
.game-screen .question-badges > * { white-space: nowrap; }
@media (hover: none) { .game-screen .answer-key { display: none; } }
@media (max-width: 420px) { .gs-bar { padding: 4px 8px 4px 12px; } .gs-bar #quiz-meta, .gs-info { font-size: 13px; } .gs-exit { padding: 6px 12px; } }
.game-screen .question-text { line-height: 1.45; margin-bottom: 10px; }
.game-screen .answer-btn { padding: 9px 12px; margin-bottom: 8px; line-height: 1.4; }
.game-screen .explanation { margin: 10px 0; padding: 12px; }
.game-screen .next-btn { margin-top: 10px; }
.game-screen .sd-tools { margin-top: 6px; }
.game-screen .sd-ended { margin-top: 18px; }
.game-screen .party { padding-bottom: 8px; }
.game-screen .party-title { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

.gs-dialog { margin: auto; max-width: min(420px, calc(100vw - 32px)); padding: 18px; border: 1px solid var(--border-mid); border-radius: 12px; background: var(--bg); color: var(--text); }
.gs-dialog::backdrop { background: rgba(0, 0, 0, 0.45); }
.gs-dialog p { margin: 0 0 14px; font-size: 16px; line-height: 1.5; color: var(--text); }
.gs-dialog-btns { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.gs-dialog-btns button { min-height: 44px; padding: 8px 16px; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); font-family: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
.gs-dialog-btns button:is(:hover, :focus-visible) { background: var(--subtle); }
.gs-dialog-btns button:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.gs-dialog-btns .gs-leave { border-color: var(--text); }
`;

export function gameScreenCss() {
  if (document.getElementById('gs-css')) return;
  const style = document.createElement('style');
  style.id = 'gs-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
