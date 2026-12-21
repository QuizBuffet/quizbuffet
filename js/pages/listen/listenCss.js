// Styles for Listen's "terrace session" (inside the full-screen game frame), injected once on
// first use. FIXED COLOURS, a documented exception like Flashcards and Word Scramble: the same
// look in every theme, light and dark. A warm cream backdrop with a soft blurred sky (static
// radial gradients) and a few static lemons (listenDecoHtml.js), a cream card with a blue and
// cream awning stripe, the transcript as labelled rows in Playfair Display (the part being read
// gets the orange pill, dark text, and a left bracket), and a pale blue side panel with the
// controls (an orange play button with a white icon) and today's counts. Under 900px the side
// panel docks at the bottom of the card (grid areas, the side and foot become display:contents).
// The settings sheet is a modal dialog on the right (700px and up) or from the bottom. Every text
// measured 4.5:1 or better against the pixels behind it (see CLAUDE.md, "Listen mode"). No
// animation; the only transitions (progress fill, switch knob) sit inside no-preference.
const SERIF = "'Playfair Display', 'QB Lining', Georgia, serif";
const CSS = `
.game-screen.lsn-room { color-scheme: light; color: #22252b; background: radial-gradient(70% 45% at 50% -8%, #d8dee2 0%, rgba(216, 222, 226, 0) 70%), radial-gradient(26% 30% at 90% 12%, #f6ecc2 0%, rgba(246, 236, 194, 0) 70%), radial-gradient(30% 32% at 6% 92%, #f1e5c6 0%, rgba(241, 229, 198, 0) 70%), linear-gradient(#efece4, #f5f0e5); }
.lsn-room [hidden] { display: none !important; }
.lsn-room .gs-bar { max-width: none; border: 0; padding: 16px 28px 10px; gap: 12px; }
.lsn-room .gs-info { flex-wrap: nowrap; gap: 14px; color: #3b3e44; }
.lsn-room .gs-exit, .lsn-gear { border: 1.5px solid #c4c0b1; background: #fbf9f3; color: #22252b; }
.lsn-room .gs-exit:is(:hover, :focus-visible), .lsn-gear:is(:hover, :focus-visible) { background: #fff; border-color: #8f8b7d; }
.lsn-room .gs-exit:focus-visible, .lsn-gear:focus-visible { outline: 2px solid #3d6bb3; outline-offset: 2px; }
.lsn-room .gs-dialog { color-scheme: light; }
.lsn-brand { display: flex; align-items: baseline; gap: 12px; min-width: 0; color: #22252b; }
.lsn-logo { flex: none; font-family: ${SERIF}; font-weight: 700; font-size: 22px; }
.lsn-slash { flex: none; color: #5f6268; font-size: 18px; }
.lsn-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 700; }
.lsn-ptitle { margin-left: auto; display: flex; align-items: center; min-width: 0; }
.lsn-pname { display: none; }
.lsn-count { font-size: 14px; font-weight: 600; color: #474a50; white-space: nowrap; }
.lsn-gear { flex: none; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; min-width: 44px; padding: 6px 16px; border-radius: 999px; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
.lsn-gear svg { flex: none; }

.gs-fit.lsn-box { zoom: 1; --gs-k: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 6px 28px 26px; }
.lsn { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; width: 100%; max-width: 1140px; margin: 0 auto; }
.lsn-lemon { position: absolute; z-index: 0; width: 86px; pointer-events: none; }
.lsn-lemon svg { display: block; width: 100%; height: auto; }
.lsn-lemon-1 { top: -34px; left: -56px; width: 92px; transform: rotate(-12deg); }
.lsn-lemon-2 { top: -30px; right: -34px; width: 66px; transform: rotate(18deg); }
.lsn-lemon-3 { bottom: 10px; left: -40px; width: 62px; transform: rotate(8deg); }
.lsn-lemon-4 { bottom: -22px; right: -52px; width: 84px; transform: rotate(-20deg); }
.lsn-side .lsn-lemon-5 { top: 26px; right: 30px; width: 46px; transform: rotate(14deg); }

.lsn-card { position: relative; z-index: 1; flex: 1; min-height: 0; max-height: 820px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 37%); grid-template-rows: 14px auto minmax(0, 1fr) auto; grid-template-areas: "awn side" "head side" "script side" "foot side"; border-radius: 28px; background: #fffdf7; box-shadow: 0 26px 60px rgba(80, 66, 30, 0.16), 0 2px 6px rgba(80, 66, 30, 0.08); overflow: hidden; }
.lsn-awn { grid-area: awn; background: repeating-linear-gradient(90deg, #4a7bc8 0 18px, #f4eee0 18px 36px); }
.lsn-head { grid-area: head; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 26px 44px 12px; }
.lsn-air, .lsn-dom { display: inline-block; padding: 5px 12px; border-radius: 999px; background: #ebe8e0; color: #33363b; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; line-height: 1.3; text-transform: uppercase; }
.lsn-air-on { background: #3d6bb3; color: #fff; }
.lsn-dom { max-width: 46%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lsn-part { margin-left: auto; font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #55574d; }
.lsn-part-s { display: none; }
.lsn-script { grid-area: script; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 2px 44px 12px; }
.lsn-note { margin: 0 0 16px; max-width: 46em; font-size: 15px; line-height: 1.5; color: #4e5157; }
.lsn-loading, .lsn-done { margin: 8px 0 14px; font-size: 17px; line-height: 1.5; color: #22252b; }
.lsn-rows { display: flex; flex-direction: column; gap: 8px; }
.lsn-row { position: relative; display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 18px; align-items: start; width: 100%; box-sizing: border-box; margin: 0; padding: 7px 10px 7px 14px; border: 0; border-radius: 14px; background: none; color: #22252b; text-align: left; font: inherit; cursor: pointer; -webkit-user-select: text; user-select: text; }
.lsn-row:hover:not(:disabled) { background: #f5f1e6; }
.lsn-row:focus-visible { outline: 2px solid #3d6bb3; outline-offset: 1px; }
.lsn-row:disabled { cursor: default; color: #22252b; }
.lsn-pill { display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-height: 26px; margin-top: 2px; padding: 2px 10px; border-radius: 999px; background: #ebe8e0; color: #33363b; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; line-height: 1.2; text-transform: uppercase; }
.lsn-txt { font-family: ${SERIF}; font-weight: 700; font-size: clamp(18px, 1.55vw, 22px); line-height: 1.32; color: #22252b; overflow-wrap: anywhere; }
.lsn-now .lsn-pill { background: #f08a4b; color: #2b1709; }
.lsn-now::before { content: ''; position: absolute; left: -2px; top: 0; bottom: 0; width: 12px; border: 3px solid #e0702f; border-right: 0; border-radius: 16px 0 0 16px; }
.lsn-right .lsn-pill { background: #d3ebd7; color: #1b4a28; }
.lsn-now.lsn-right .lsn-pill { background: #f08a4b; color: #2b1709; }
.lsn-ok svg { display: block; }
.lsn-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.lsn-wait { font-style: italic; font-weight: 500; color: #55585e; }
.lsn-code { margin: 0 0 4px 124px; padding: 10px 12px; border-radius: 10px; background: #f1eee5; color: #22252b; font: 14px/1.45 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
.lsn-foot { grid-area: foot; display: flex; align-items: center; gap: 24px; padding: 14px 44px 26px; }
.lsn-bar { flex: 1; height: 8px; border-radius: 999px; background: #e8e5dd; overflow: hidden; }
#lsn-bar-fill { display: block; width: 0; height: 100%; border-radius: inherit; background: #e0702f; }
.lsn-status { margin: 0; max-width: 62%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 700; color: #4e5157; }
.lsn-dockbg { display: none; }

.lsn-side { grid-area: side; position: relative; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; align-items: center; gap: 20px; padding: 44px 34px 26px; border-left: 1.5px dashed #b7c4db; background: #edf2fa; text-align: center; }
.lsn-side-head { max-width: 340px; }
.lsn-kicker { margin: 0; font-size: 12px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: #4f535b; }
.lsn-title { margin: 8px 0 8px; font-family: ${SERIF}; font-weight: 700; font-size: clamp(24px, 2.4vw, 32px); line-height: 1.12; color: #22252b; text-wrap: balance; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
.lsn-countline { margin: 0; font-size: 14px; line-height: 1.45; color: #474b53; }
.lsn-ctrl { display: flex; align-items: center; justify-content: center; gap: 18px; }
.lsn-btn { display: grid; place-items: center; margin: 0; padding: 0; border-radius: 50%; font: inherit; cursor: pointer; }
.lsn-skip { width: 58px; height: 58px; border: 1.5px solid #c2c9d6; background: #fff; color: #22252b; }
.lsn-skip:hover:not(:disabled) { border-color: #7d8696; }
.lsn-play { width: 96px; height: 96px; border: 0; color: #fff; background: radial-gradient(circle at 36% 28%, #f3955a 0%, #e5743a 55%, #d8642b 100%); box-shadow: 0 6px 0 #b4501d, 0 16px 28px rgba(216, 100, 43, 0.32); }
.lsn-play svg { filter: drop-shadow(0 1px 1px rgba(110, 45, 10, 0.5)); }
.lsn-play:not(.lsn-on) svg { margin-left: 5px; }
.lsn-play:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 3px 0 #b4501d, 0 10px 20px rgba(216, 100, 43, 0.3); }
.lsn-btn:disabled { opacity: 0.45; cursor: default; }
.lsn-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.lsn-act, .lsn-again { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; margin: 0; padding: 0 18px; border: 1.5px solid #c2c9d6; border-radius: 999px; background: #fff; color: #22252b; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
.lsn-again { min-height: 48px; }
.lsn-act:hover:not(:disabled), .lsn-again:hover { border-color: #7d8696; }
.lsn-act[aria-pressed="true"] { border-color: #22252b; background: #22252b; color: #fff; }
.lsn-act:disabled { opacity: 0.5; cursor: default; }
.lsn-btn:focus-visible, .lsn-act:focus-visible, .lsn-again:focus-visible { outline: 3px solid #3d6bb3; outline-offset: 3px; }
.lsn-stats { margin-top: auto; width: 100%; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding-top: 18px; border-top: 1.5px solid #cdd6e4; }
.lsn-stat { display: flex; flex-direction: column; gap: 4px; }
.lsn-stat-k { font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #4f535b; }
.lsn-stat-v { font-family: ${SERIF}; font-weight: 700; font-size: 28px; line-height: 1.1; color: #22252b; }
.lsn-side-note { margin: 0; font-size: 13px; line-height: 1.45; color: #474b53; }

.lsn-room .lsn-sheet { position: fixed; inset: 24px 24px 24px auto; width: min(430px, calc(100vw - 48px)); height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; border-radius: 28px; background: #fffdf7; color: #22252b; color-scheme: light; box-shadow: 0 30px 80px rgba(30, 26, 10, 0.28); overflow: hidden; }
.lsn-sheet::backdrop { background: rgba(58, 54, 40, 0.38); }
.lsn-sheet-in { box-sizing: border-box; height: 100%; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; padding: 30px 30px 24px; }
.lsn-sheet-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.lsn-sheet h2 { margin: 0; font-family: ${SERIF}; font-weight: 700; font-size: 32px; line-height: 1.1; color: #22252b; }
.lsn-close { flex: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 44px; padding: 0 16px; border: 1.5px solid #c4c0b1; border-radius: 999px; background: #fff; color: #22252b; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
.lsn-close:hover { border-color: #8f8b7d; }
.lsn-awn-s { flex: none; height: 12px; margin: 20px 0 6px; border-radius: 999px; }
.lsn-flabel { display: block; margin: 20px 0 10px; font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #4f535b; }
.lsn-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.lsn-chip { min-width: 52px; min-height: 44px; padding: 0 18px; border: 1.5px solid #cdd1d8; border-radius: 999px; background: #fff; color: #22252b; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
.lsn-chip:hover { border-color: #7d8696; }
.lsn-chip[aria-pressed="true"] { border-color: #22252b; background: #22252b; color: #fff; }
.lsn-hint { margin: 8px 0 0; font-size: 14px; line-height: 1.45; color: #4e5157; }
.lsn-sheet select { box-sizing: border-box; width: 100%; min-height: 48px; padding: 0 12px; border: 1.5px solid #cdd1d8; border-radius: 10px; background: #fff; color: #22252b; font-family: inherit; font-size: 16px; font-weight: 600; }
.lsn-wake { display: flex; align-items: flex-start; gap: 14px; margin-top: 24px; padding: 16px 18px; border-radius: 16px; background: #edf2fa; }
.lsn-wake input { -webkit-appearance: none; appearance: none; position: relative; flex: none; width: 52px; height: 30px; margin: 0; border-radius: 999px; background: #8f97a6; cursor: pointer; }
.lsn-wake input::before { content: ''; position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3); }
.lsn-wake input:checked { background: #3d6bb3; }
.lsn-wake input:checked::before { left: 25px; }
.lsn-wake input:disabled { opacity: 0.5; cursor: default; }
.lsn-wake label { display: block; font-size: 16px; font-weight: 800; line-height: 1.35; color: #22252b; cursor: pointer; }
.lsn-wake .lsn-hint { margin-top: 4px; }
.lsn-sheet-note { margin: auto 0 0; padding-top: 24px; font-size: 13px; line-height: 1.5; color: #4e5157; }
.lsn-chip:focus-visible, .lsn-close:focus-visible, .lsn-sheet select:focus-visible, .lsn-wake input:focus-visible { outline: 3px solid #3d6bb3; outline-offset: 2px; }
[data-color="neon"] .lsn-room :is(h1, h2) { color: #22252b !important; text-shadow: none; animation: none; }
[data-color="neon"] .lsn-room a:hover { color: #22252b !important; text-shadow: none; }
@media (prefers-reduced-motion: no-preference) { #lsn-bar-fill { transition: width 0.3s ease; } .lsn-wake input::before { transition: left 0.15s ease; } }

@media (max-width: 899px) {
  .lsn-room .gs-bar { position: relative; padding: 10px 12px; }
  .lsn-room .gs-exit { order: -1; width: 48px; height: 48px; padding: 0; justify-content: center; }
  .lsn-room .gs-exit span, .lsn-gear span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .lsn-room .gs-exit svg { width: 16px; height: 16px; }
  .lsn-brand { display: none; }
  .lsn-ptitle { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); flex-direction: column; max-width: calc(100% - 140px); line-height: 1.2; text-align: center; }
  .lsn-pname { display: block; font-size: 19px; font-weight: 800; color: #22252b; }
  .lsn-count { font-size: 14px; font-weight: 700; color: #474a50; }
  .lsn-gear { margin-left: auto; width: 48px; height: 48px; padding: 0; justify-content: center; }
  .gs-fit.lsn-box { padding: 2px 10px 10px; }
  .lsn { max-width: 680px; }
  .lsn-lemon-2, .lsn-lemon-3, .lsn-lemon-4 { display: none; }
  .lsn-lemon-1 { top: 2px; left: -34px; width: 58px; }
  .lsn-card { max-height: none; grid-template-columns: minmax(0, 1fr); grid-template-rows: 16px auto minmax(0, 1fr) auto auto auto auto; grid-template-areas: "awn" "head" "script" "bar" "ctrl" "acts" "status"; border-radius: 26px; }
  .lsn-side, .lsn-foot { display: contents; }
  .lsn-side-head, .lsn-stats, .lsn-side-note, .lsn-side .lsn-lemon { display: none; }
  .lsn-dockbg { display: block; grid-column: 1; grid-row: bar-start / status-end; border-top: 1.5px dashed #b7c4db; background: #edf2fa; }
  .lsn-head { flex-wrap: nowrap; padding: 16px 18px 8px; gap: 8px; }
  .lsn-air { flex: none; }
  .lsn-dom { flex: 0 1 auto; min-width: 0; max-width: none; }
  .lsn-part { flex: none; }
  .lsn-part-l { display: none; }
  .lsn-part-s { display: inline; }
  .lsn-script { padding: 2px 12px 10px; }
  .lsn-note { font-size: 14px; margin-bottom: 10px; padding: 0 6px; }
  .lsn-row { grid-template-columns: 78px minmax(0, 1fr); gap: 10px; padding: 6px 6px 6px 10px; }
  .lsn-pill { font-size: 11px; letter-spacing: 0.06em; padding: 2px 6px; }
  .lsn-txt { font-size: 18px; line-height: 1.3; }
  .lsn-code { margin-left: 98px; }
  .lsn-bar { grid-area: bar; position: relative; z-index: 1; margin: 14px 22px 0; }
  .lsn-ctrl { grid-area: ctrl; position: relative; z-index: 1; padding-top: 12px; }
  .lsn-acts { grid-area: acts; position: relative; z-index: 1; padding-top: 12px; }
  .lsn-status { grid-area: status; position: relative; z-index: 1; max-width: none; padding: 8px 16px 12px; text-align: center; font-weight: 600; }
  .lsn-play { width: 76px; height: 76px; }
  .lsn-skip { width: 52px; height: 52px; }
}
@media (max-width: 899px) and (max-height: 700px) {
  .lsn-head { padding-top: 12px; }
  .lsn-txt { font-size: 17px; }
  .lsn-play { width: 64px; height: 64px; box-shadow: 0 4px 0 #b4501d, 0 10px 20px rgba(216, 100, 43, 0.3); }
  .lsn-skip { width: 48px; height: 48px; }
  .lsn-ctrl { padding-top: 8px; gap: 16px; }
  .lsn-acts { padding-top: 8px; }
  .lsn-bar { margin-top: 10px; }
  .lsn-status { padding: 6px 16px 8px; }
}
@media (max-width: 699px) {
  .lsn-room .lsn-sheet { inset: auto 0 0 0; width: 100%; border-radius: 28px 28px 0 0; }
  .lsn-sheet-in { height: auto; max-height: 88vh; max-height: 88dvh; padding: 24px 20px calc(20px + env(safe-area-inset-bottom)); }
  .lsn-close { width: 52px; height: 52px; padding: 0; border-radius: 50%; }
  .lsn-close span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .lsn-sheet h2 { font-size: 30px; }
  .lsn-flabel { margin-top: 16px; }
}
`;

export function listenCss() {
  if (document.getElementById('lsn-css')) return;
  const style = document.createElement('style');
  style.id = 'lsn-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
