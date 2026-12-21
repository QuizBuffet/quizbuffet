// Styles for the Make it social "card table", injected once (partyTable.js), after partyFxCss so
// these win. FIXED COLOURS, a documented exception like Flashcards (whose table tokens and navy
// glows it shares, components/cardTable/cardTableBase.js): cream ticket cards with notch circles,
// dark navy pills with coloured number badges, an orange call to action with a dashed inner ring,
// serif headings (digits through the 'QB Lining' face). The theme tokens are pinned inside the
// table too, so the shared party rules (partyFxCss, style.css) draw in the same palette in every
// colour theme. Every text measured 4.5:1 or better against the pixels behind it (CLAUDE.md).
// This file: frame, bar, building blocks, pick screen, lobby, pass setup, notices, join form.
// The play screens are in partyPlayCss.js.
import { CARD_TABLE_BASE } from '../../../components/cardTable/cardTableBase.js';
import { partyPlayCss } from './partyPlayCss.js';

const SERIF = "'Playfair Display', 'QB Lining', Georgia, serif";
const CSS = `
.game-screen.pt-table { ${CARD_TABLE_BASE}
  --text: #fff; --text-mid: #c9d3e8; --bg: #14224a; --subtle: #22345f; --surface: #1b2c58; --border: rgba(255, 255, 255, 0.14); --border-mid: rgba(255, 255, 255, 0.3); --link: #f2d55c;
  --pt-teal: #8fd3dd; --pt-mint: #93d3a0; --pt-body: #3c4256; --pt-notch: #1a2c5b; --pt-serif: ${SERIF}; }
.pt-table .party { --party-link: #f2d55c; }
.pt-table .gs-bar { max-width: none; border: 0; padding: 12px 20px; gap: 12px; }
.pt-table .gs-info { color: var(--ft-soft); gap: 10px; flex-wrap: nowrap; }
.pt-table .gs-exit, .pt-table .gs-tool { order: 2; border: 1.5px solid rgba(255, 255, 255, 0.45); background: transparent; color: var(--ft-text); }
.pt-table .gs-tool { order: 1; }
.pt-table :is(.gs-exit, .gs-tool):is(:hover, :focus-visible) { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.pt-table :is(.gs-exit, .gs-tool):focus-visible { outline: 2px solid #fff; }
.pt-table .gs-dialog { color-scheme: dark; background: #14224a; color: #fff; border-color: rgba(255, 255, 255, 0.3); }
.pt-brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; color: var(--ft-text); }
.pt-logo { flex: none; font-family: var(--pt-serif); font-weight: 600; font-size: 21px; }
.pt-slash { flex: none; color: var(--ft-soft); font-size: 18px; }
.pt-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 600; }
.pt-ptitle { display: none; }
.pt-tpills { flex: none; margin-left: auto; display: flex; gap: 10px; }
.pt-tpills:empty { display: none; }

.gs-fit.pt-box { zoom: 1; --gs-k: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 4px 0 12px; }
.pt-box > .party { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 0; }
.pt-scr { flex: 1; min-height: 0; width: 100%; max-width: 1320px; margin: 0 auto; box-sizing: border-box; }
.pt-table .party a { color: inherit; }
[data-color="neon"] .pt-table a:hover { color: inherit !important; text-shadow: none; }
[data-color="neon"] .pt-table :is(h1, h2, h3) { color: inherit !important; text-shadow: none; animation: none; }
.pt-center { display: flex; flex-direction: column; align-items: center; gap: 16px; overflow-y: auto; overscroll-behavior: contain; padding: 12px 22px; text-align: center; }
.pt-center > :first-child { margin-top: auto; }
.pt-center > :last-child { margin-bottom: auto; }

/* building blocks */
.pt-ticket { position: relative; box-sizing: border-box; border-radius: 26px; background: var(--ft-cream); color: var(--ft-ink); padding: 24px 28px; box-shadow: 0 18px 40px rgba(4, 10, 30, 0.42); }
.pt-ticket::before, .pt-ticket::after { content: ''; position: absolute; top: 50%; width: 28px; height: 28px; margin-top: -14px; border-radius: 50%; background: var(--pt-notch); }
.pt-ticket::before { left: -14px; }
.pt-ticket::after { right: -14px; }
.pt-panel { box-sizing: border-box; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.08); background: rgba(10, 20, 46, 0.55); padding: 20px 22px; color: #fff; }
.pt-kick { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ft-soft); }
.pt-ticket .pt-kick, .pt-kick-blue { color: #3d55a6; }
.pt-ticket .pt-kick-or { color: #9c4a12; }
.pt-chip-o { align-self: flex-start; margin: 0; padding: 6px 14px; border-radius: 999px; background: var(--ft-or); color: var(--ft-ink); font-size: 13px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.pt-h { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(2.2rem, 9.5vw, 3.2rem); line-height: 1.02; color: #fff; text-wrap: balance; font-variant-numeric: lining-nums; }
.pt-h2 { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(1.9rem, 7vw, 2.6rem); line-height: 1.05; color: var(--ft-ink); }
.pt-h3 { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(1.5rem, 5vw, 1.9rem); line-height: 1.1; color: #fff; }
.pt-lead { margin: 0; max-width: 34em; color: var(--ft-soft); font-size: 1.05rem; line-height: 1.5; }
.pt-pill { display: inline-flex; align-items: center; gap: 9px; min-height: 40px; box-sizing: border-box; padding: 4px 16px 4px 4px; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 999px; background: var(--ft-pill); color: #fff; font-size: 15px; font-weight: 700; line-height: 1.2; white-space: nowrap; }
.pt-num { display: inline-grid; place-items: center; flex: none; min-width: 32px; height: 32px; box-sizing: border-box; padding: 0 7px; border-radius: 999px; background: #fff; color: var(--ft-ink); font-size: 14px; font-weight: 800; font-variant-numeric: lining-nums tabular-nums; }
.pt-num-yellow { background: var(--ft-yel); }
.pt-num-orange { background: var(--ft-or); }
.pt-num-teal { background: var(--pt-teal); }
.pt-num-green { background: var(--pt-mint); }
.pt-num-peri { background: #b9c7f2; }
.pt-rpills { list-style: none; display: flex; flex-wrap: wrap; gap: 10px; margin: 2px 0 0; padding: 0; }
.pt-status .pt-led { position: relative; width: 30px; height: 30px; border-radius: 50%; background: var(--pt-mint); }
.pt-status .pt-led::after { content: ''; position: absolute; inset: 11px; border-radius: 50%; background: var(--ft-ink); }
.pt-score .pt-num svg { display: block; }
.pt-score b { font-weight: 800; color: #fff; }
.pt-score-t { color: var(--ft-soft); font-weight: 600; }
.pt-cta { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; min-height: 60px; padding: 12px 30px; border: 0; border-radius: 999px; background: var(--ft-or); color: var(--ft-ink); font-family: inherit; font-size: 1.15rem; font-weight: 800; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; box-shadow: 0 6px 0 #0e1834, 0 14px 30px rgba(0, 0, 0, 0.3); }
.pt-cta::before { content: ''; position: absolute; inset: 6px; border: 2px dashed rgba(255, 255, 255, 0.75); border-radius: inherit; pointer-events: none; }
.pt-cta:is(:hover, :focus-visible):not(:disabled) { background: #f6b17c; }
.pt-cta-blue { background: #3d55a6; color: #fff; }
.pt-cta-blue:is(:hover, :focus-visible):not(:disabled) { background: #4862b8; }
.pt-cta:disabled { background: #56627f; color: #eef1f7; cursor: not-allowed; box-shadow: none; }
.pt-cta:disabled::before { border-color: rgba(255, 255, 255, 0.3); }
.pt-cta-wide { width: 100%; }
.pt-table :is(.pt-cta, .pt-btn-ink, .pt-btn-line, .pt-linkbtn, .pt-x, .pt-tile, .party-cell):focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.pt-ticket :is(.pt-cta, .pt-btn-ink, .pt-btn-line, .pt-linkbtn, .pt-x, .pt-input):focus-visible { outline-color: var(--ft-ink); }
.pt-btn-ink, .pt-btn-line { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; box-sizing: border-box; padding: 8px 20px; border: 1.5px solid var(--ft-ink); border-radius: 999px; background: var(--ft-ink); color: #fff; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
.pt-btn-line { background: transparent; color: var(--ft-ink); }
.pt-btn-ink:hover { background: #2a3a63; }
.pt-btn-line:hover { background: rgba(28, 41, 71, 0.08); }
.pt-linkbtn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 4px 6px; border: 0; background: none; color: #fff; font-family: inherit; font-size: 15px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.pt-ticket .pt-linkbtn { color: var(--ft-ink); }
.pt-label { display: block; margin: 8px 0 0; color: var(--ft-ink); font-size: 14px; font-weight: 700; }
.pt-input { box-sizing: border-box; width: 100%; min-height: 48px; padding: 10px 14px; border: 2px solid #b7aa8b; border-radius: 14px; background: #fff; color: var(--ft-ink); font-family: inherit; font-size: 17px; }
.pt-input:focus { border-color: var(--ft-ink); }
.pt-input::placeholder { color: #6b6f7c; }
.pt-note { margin: 0; color: var(--ft-mut); font-size: 12.5px; line-height: 1.45; }
.pt-note a, .pt-room-p a, .pt-notice-p a { color: var(--ft-ink); font-weight: 700; }
.pt-busy { display: inline-flex; gap: 6px; vertical-align: middle; }
.pt-busy i { width: 9px; height: 9px; border-radius: 50%; background: currentColor; opacity: 0.5; }
@media (prefers-reduced-motion: no-preference) {
  .pt-busy i { animation: pt-blink 1.2s ease-in-out infinite; }
  .pt-busy i:nth-child(2) { animation-delay: 0.2s; }
  .pt-busy i:nth-child(3) { animation-delay: 0.4s; }
  .pt-knob, .pt-knob::after { transition: background 0.2s, transform 0.2s; }
}
@keyframes pt-blink { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }

/* avatars: fixed pastel discs with navy initials and a cream ring */
.pt-table .party-av { width: 44px; height: 44px; background: oklch(0.84 0.1 calc(var(--h) * 1deg)); color: var(--ft-ink); box-shadow: 0 0 0 3px var(--ft-cream); font-family: inherit; font-size: 15px; font-weight: 800; letter-spacing: 0.02em; }
.pt-table .party-dots .party-av { width: 30px; height: 30px; margin-left: -9px; border: 0; font-size: 11px; box-shadow: 0 0 0 2px var(--ft-cream); }
.pt-table .party-dots .party-av:first-child { margin-left: 0; }

/* pick a way to play */
.pt-pick { display: flex; flex-direction: column; gap: 22px; overflow-y: auto; overscroll-behavior: contain; padding: 6px 22px 18px; }
.pt-pick-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.pt-ways { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.pt-way { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 26px 26px 24px; }
.pt-way-art { display: flex; margin-bottom: 4px; }
.pt-gav { display: grid; place-items: center; width: 48px; height: 48px; margin-left: -12px; border-radius: 50%; box-shadow: 0 0 0 3px var(--ft-cream); color: var(--ft-ink); }
.pt-gav-1 { margin-left: 0; background: var(--ft-or); }
.pt-gav-2 { background: var(--pt-teal); }
.pt-gav-3 { background: var(--ft-yel); }
.pt-phone-tile { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 16px; background: var(--ft-or); color: var(--ft-ink); }
.pt-way-h { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(2rem, 7.5vw, 2.6rem); line-height: 1.02; color: var(--ft-ink); }
.pt-way-p { margin: 0; color: var(--pt-body); font-size: 1rem; line-height: 1.5; }
.pt-way .pt-input { max-width: 340px; }
.pt-way .pt-cta { margin-top: auto; }
.pt-way .pt-note { margin-bottom: 6px; }

/* lobby (online) and pass the phone setup */
.pt-lobby { display: flex; flex-direction: column; }
.pt-lobby-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 14px; padding: 6px 22px 14px; }
.pt-lobby-foot { flex: none; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 22px 0; }
.pt-lobby .pt-seatsp { order: 5; }
.pt-lobby .pt-scoring { order: 6; }
.pt-room { display: flex; align-items: center; gap: 18px; padding: 22px 26px; }
.pt-room-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.pt-code { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(3.2rem, 16vw, 6.6rem); line-height: 0.95; letter-spacing: 0.05em; color: var(--ft-ink); font-variant-numeric: lining-nums; }
.pt-room-p { margin: 0; color: var(--pt-body); font-size: 15px; line-height: 1.45; }
.pt-room-in { margin: 0; color: var(--ft-ink); font-size: 17px; font-weight: 700; line-height: 1.4; }
.pt-room-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.pt-qr-tile { flex: none; padding: 8px; border: 3px solid #e6dac0; border-radius: 18px; background: #fff; }
.pt-qr-tile .party-qr, .pt-qr-tile .party-qr svg { display: block; width: 112px; height: 112px; }
.pt-msgs { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.pt-msg { margin: 0; padding: 10px 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.09); color: #fff; font-size: 14px; line-height: 1.45; text-align: left; }
.pt-msg p { margin: 0; }
.pt-msg-warn { border-left: 4px solid var(--ft-yel); }
.pt-foot-note { margin: 0; color: var(--ft-soft); font-size: 14px; line-height: 1.45; text-align: center; }
.pt-foot-note a { color: #fff; font-weight: 700; }
.pt-game { display: flex; flex-direction: column; gap: 12px; }
.pt-game .pt-kick, .pt-scoring .pt-kick { color: var(--ft-soft); }
.pt-seg { position: relative; display: flex; min-width: 0; margin: 0; padding: 4px; border: 0; border-radius: 999px; background: #0b1631; }
.pt-seg-in { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; pointer-events: none; }
.pt-seg label { flex: 1 1 0; display: grid; place-items: center; min-height: 44px; padding: 0 18px; border-radius: 999px; color: #fff; font-size: 16px; font-weight: 700; white-space: nowrap; cursor: pointer; font-variant-numeric: lining-nums tabular-nums; }
.pt-seg-in:checked + label { background: var(--ft-cream); color: var(--ft-ink); }
.pt-seg-in:focus-visible + label { outline: 3px solid #fff; outline-offset: 2px; }
.pt-seg label:hover { background: rgba(255, 255, 255, 0.08); }
.pt-seg-in:checked + label:hover { background: #fff; }
.pt-desc { margin: 0; color: var(--ft-soft); font-size: 14px; line-height: 1.45; }
.pt-summary { margin: 0; font-size: 17px; font-weight: 700; line-height: 1.4; }
.pt-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; margin: 0; padding: 0; border: 0; }
.pt-row-l { font-size: 17px; font-weight: 700; }
.pt-seg-n label { min-width: 40px; padding: 0 12px; }
.pt-switch { position: relative; display: flex; align-items: center; gap: 14px; min-height: 44px; cursor: pointer; }
.pt-switch-t { flex: 1; display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700; line-height: 1.3; }
.pt-switch-t small { color: var(--ft-soft); font-size: 13px; font-weight: 500; }
.pt-switch input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; }
.pt-knob { position: relative; flex: none; width: 54px; height: 32px; border-radius: 999px; background: #56627f; }
.pt-knob::after { content: ''; position: absolute; top: 4px; left: 4px; width: 24px; height: 24px; border-radius: 50%; background: var(--ft-cream); }
.pt-switch input:checked + .pt-knob { background: var(--pt-mint); }
.pt-switch input:checked + .pt-knob::after { transform: translateX(22px); }
.pt-switch input:focus-visible + .pt-knob { outline: 3px solid #fff; outline-offset: 2px; }
.pt-rules { list-style: none; display: flex; flex-direction: column; gap: 12px; margin: 12px 0 0; padding: 0; }
.pt-rules li { display: flex; align-items: center; gap: 12px; color: #fff; font-size: 15px; line-height: 1.4; }
.pt-rules .pt-num { min-width: 46px; height: 46px; padding: 0 4px; font-size: 13px; }
.pt-rules-ink li { color: var(--ft-ink); font-size: 16px; }
.pt-side-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
.pt-side-note { color: var(--ft-soft); font-size: 14px; white-space: nowrap; font-variant-numeric: lining-nums; }
.pt-seats { list-style: none; display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; }
.pt-table .pt-seat { display: flex; align-items: center; justify-content: flex-start; gap: 14px; min-height: 62px; box-sizing: border-box; padding: 8px 16px 8px 10px; border: 0; border-radius: 16px; background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 17px; font-weight: 700; }
.pt-seat-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pt-tags { display: flex; gap: 8px; }
.pt-tag { color: #a6e3b4; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.pt-seat.is-away .pt-tag { color: var(--ft-soft); }
.pt-table .pt-seat-wait { background: transparent; border: 2px dashed rgba(255, 255, 255, 0.35); color: var(--ft-soft); font-weight: 600; font-size: 15px; }
.pt-seat-plus { display: grid; place-items: center; width: 44px; height: 44px; box-sizing: border-box; border: 1.5px solid rgba(255, 255, 255, 0.5); border-radius: 50%; color: #fff; }
.pt-names-card .party-names { list-style: none; display: flex; flex-direction: column; gap: 10px; width: 100%; margin: 6px 0 2px; padding: 0; }
.pt-names-card .party-name-row { display: flex; align-items: center; gap: 12px; margin: 0; }
.pt-names-card .party-av { box-shadow: 0 0 0 3px #fff; }
.pt-x { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1.5px solid var(--ft-ink); border-radius: 50%; background: transparent; color: var(--ft-ink); cursor: pointer; }
.pt-x:hover { background: rgba(28, 41, 71, 0.08); }

/* single-ticket notices and the join form */
.pt-notice { width: 100%; max-width: 540px; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 30px 28px; }
.pt-notice-ico { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 18px; background: var(--pt-teal); color: var(--ft-ink); }
.pt-notice-h { margin: 0; font-family: var(--pt-serif); font-weight: 700; font-size: clamp(1.45rem, 5vw, 2rem); line-height: 1.15; color: var(--ft-ink); text-wrap: balance; }
.pt-notice-p { margin: 0; color: var(--pt-body); font-size: 16px; line-height: 1.5; }
.pt-notice-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 6px; }
.pt-notice .pt-busy { color: var(--ft-ink); }
.pt-join-card { align-items: stretch; text-align: left; }
.party-join { display: flex; flex-direction: column; align-items: stretch; gap: 8px; }
.party-join .pt-chip-o { margin-bottom: 4px; }
.party-join .pt-cta { margin-top: 6px; }
.pt-code-input { max-width: 230px; font-family: var(--pt-serif); font-size: 30px; font-weight: 700; letter-spacing: 0.3em; text-transform: uppercase; font-variant-numeric: lining-nums; }
.pt-msg-ink { margin: 2px 0 0; color: var(--ft-ink); font-size: 15px; font-weight: 700; line-height: 1.45; }
.pt-msg-ink:empty { display: none; }
.pt-under { max-width: 520px; margin: 0; color: var(--ft-soft); font-size: 15px; line-height: 1.5; text-align: center; }
.pt-under a { color: #fff; font-weight: 700; }

@media (min-width: 900px) {
  .pt-table .gs-bar { padding: 16px 32px; }
  .pt-pick { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); align-items: center; column-gap: 44px; padding: 6px 36px 22px; }
  .pt-h { font-size: clamp(3.2rem, 5.6vw, 5.2rem); }
  .pt-lead { font-size: 1.12rem; }
  .pt-ways { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: stretch; }
  .pt-way { padding: 30px 30px 28px; }
  .pt-lobby { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(300px, 0.92fr); grid-template-rows: auto minmax(0, 1fr) auto; grid-template-areas: "room room seats" "game score seats" "game score foot"; gap: 18px 20px; overflow-y: auto; overscroll-behavior: contain; padding: 6px 36px 6px; }
  .pt-lobby-body { display: contents; }
  .pt-room { grid-area: room; padding: 30px 38px; gap: 28px; }
  .pt-game { grid-area: game; }
  .pt-lobby .pt-scoring { grid-area: score; }
  .pt-lobby .pt-seatsp { grid-area: seats; border-bottom: 0; border-radius: 24px 24px 0 0; }
  .pt-lobby-pills { display: none; }
  .pt-lobby-foot { grid-area: foot; padding: 14px 22px 20px; border: 1px solid rgba(255, 255, 255, 0.08); border-top: 0; border-radius: 0 0 24px 24px; background: rgba(10, 20, 46, 0.55); }
  .pt-qr-tile .party-qr, .pt-qr-tile .party-qr svg { width: 176px; height: 176px; }
  .pt-setup { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto; grid-template-areas: "room game" "room score" "room foot"; }
  .pt-setup .pt-names-card { align-self: start; }
  .pt-setup .pt-lobby-foot { padding: 0; border: 0; background: none; }
  .pt-lobby .pt-cta-wide { min-height: 64px; font-size: 1.25rem; }
}
@media (min-width: 900px) and (min-height: 700px) { .pt-code { font-size: clamp(5rem, 9vw, 8rem); } }
@media (max-width: 899px) {
  .pt-table .gs-bar { padding: 8px 12px; gap: 10px; }
  .pt-table .gs-exit { order: -1; width: 44px; height: 44px; padding: 0; justify-content: center; }
  .pt-table .gs-exit span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .pt-table .gs-exit svg { width: 16px; height: 16px; }
  .pt-table .gs-tool { order: 3; }
  .pt-brand { display: none; }
  .pt-ptitle { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; line-height: 1.25; }
  .pt-pname { max-width: 100%; overflow: hidden; text-overflow: ellipsis; font-size: 17px; font-weight: 800; color: #fff; white-space: nowrap; }
  .pt-psub { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13.5px; color: var(--ft-soft); }
  .pt-tpills .pt-status, .pt-tpills .pt-ofpill { display: none; }
  .pt-tpills .pt-pill { min-height: 40px; padding-right: 12px; }
  .pt-tpills .pt-num { min-width: 30px; height: 30px; }
  .pt-tpills .pt-score-t { font-size: 0; }
  .pt-tpills .pt-score-t b { font-size: 15px; }
  .pt-way .pt-cta { width: 100%; }
  .pt-lobby-foot .pt-cta { width: 100%; }
}
@media (max-width: 899px) and (min-width: 600px) { .pt-pick, .pt-lobby { max-width: 680px; } }
@media (max-width: 420px) { .pt-room { padding: 18px 24px 18px 26px; gap: 12px; } .pt-qr-tile .party-qr, .pt-qr-tile .party-qr svg { width: 96px; height: 96px; } }
@media (max-height: 700px) and (max-width: 899px) { .pt-h { font-size: clamp(1.9rem, 8.4vw, 2.6rem); } .pt-lead { font-size: 0.98rem; } .pt-cta { min-height: 54px; } }
`;

export function partyTableCss() {
  if (document.getElementById('pt-css')) return;
  const style = document.createElement('style');
  style.id = 'pt-css';
  style.textContent = CSS;
  document.head.appendChild(style);
  partyPlayCss();
}
