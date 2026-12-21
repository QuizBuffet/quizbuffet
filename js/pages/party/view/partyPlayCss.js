// Make it social card table, the play screens (injected with partyTableCss.js; same fixed
// palette): countdown, the question ticket with its ring, the four colour tiles (periwinkle,
// mint, butter, tangerine with dark navy text), the reveal, the live leaderboard and progress,
// the hand-off, the board, the finale intro and the winner screen. Phones: one column that
// scrolls with the foot (status, Next) stuck to the bottom; 900px and up: the screen beside a
// leaderboard panel. Motion only inside prefers-reduced-motion: no-preference.
const CSS = `
.pt-play { display: flex; flex-direction: column; overflow-y: auto; overscroll-behavior: contain; padding: 0 20px; }
.pt-main { flex: 1 0 auto; display: flex; flex-direction: column; gap: 12px; padding-top: 4px; }
.pt-side { order: 2; margin: 16px 0 6px; }
.pt-play > .pt-foot { order: 3; position: sticky; bottom: 0; z-index: 2; display: flex; flex-direction: column; align-items: stretch; gap: 6px; margin: 0 -20px; padding: 14px 20px 2px; background: linear-gradient(to bottom, rgba(20, 34, 74, 0), #14224a 22px); }
.pt-qscr .pt-side { display: none; }
.pt-side-prog { display: none; }
.pt-prog { display: flex; flex-direction: column; gap: 10px; }
.pt-segs { display: flex; gap: 5px; }
.pt-segs i { flex: 1; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.22); }
.pt-segs i.is-done { background: var(--ft-yel); }
.pt-segs i.is-now { background: #fff; }
.pt-prog-t { margin: 0; color: var(--ft-soft); font-size: 13.5px; line-height: 1.4; text-align: center; }
.pt-prog-top .pt-prog-t { display: none; }
.pt-prog-top:empty { display: none; }

.pt-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; }
.pt-chip { display: inline-flex; align-items: center; gap: 5px; max-width: 100%; box-sizing: border-box; padding: 5px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; letter-spacing: 0.1em; line-height: 1.25; text-transform: uppercase; }
.pt-chip-green { background: var(--ft-green); color: #fff; }
.pt-chip-yellow { background: var(--ft-yel); color: var(--ft-ink); }
.pt-chip-or { background: var(--ft-or); color: var(--ft-ink); }
.pt-chip-ink { background: var(--ft-ink); color: #fff; }
.pt-chip .party-flame { margin: 0; }
.pt-speed { color: var(--ft-mut); font-size: 13px; font-weight: 600; }
.pt-speed:empty { display: none; }
.pt-table .party-double { margin: 0; padding: 8px 16px; border: 2px dashed var(--ft-yel); border-radius: 999px; background: rgba(242, 213, 92, 0.08); color: var(--ft-yel); font-size: 16px; font-weight: 800; text-align: center; }
.pt-kick-soft { color: var(--ft-soft); }

/* countdown */
.pt-countscr { gap: 14px; }
.pt-table .party-ready { margin: 6px 0 0; color: var(--ft-soft); font-size: 1.15rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
.pt-count-disc { position: relative; display: grid; place-items: center; width: clamp(150px, 40vmin, 240px); aspect-ratio: 1; border-radius: 50%; background: var(--ft-cream); box-shadow: 0 18px 40px rgba(4, 10, 30, 0.42); }
.pt-count-disc::before { content: ''; position: absolute; inset: 10px; border: 3px dashed var(--ft-or); border-radius: 50%; }
.pt-table .party-count { margin: 0; color: var(--ft-ink); font-family: var(--pt-serif); font-size: clamp(64px, 21vmin, 130px); font-weight: 700; line-height: 1; font-variant-numeric: lining-nums tabular-nums; }

/* the question ticket and its ring */
.pt-qcard { display: flex; align-items: center; gap: 18px; padding: 18px 26px; }
.pt-qbody { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.pt-table .pt-qtext { margin: 0; color: var(--ft-ink); font-family: var(--pt-serif); font-size: clamp(1.3rem, 5vw, 2.1rem); font-weight: 700; line-height: 1.16; overflow-wrap: anywhere; font-variant-numeric: lining-nums; }
.pt-table .pt-qtext.is-mid { font-size: clamp(1.15rem, 4.2vw, 1.55rem); line-height: 1.25; }
.pt-table .pt-qtext.is-long { font-family: inherit; font-size: clamp(1rem, 3.9vw, 1.15rem); font-weight: 600; line-height: 1.5; }
.pt-ticket .q-code { margin: 4px 0 0; }
.pt-ring { position: relative; flex: none; width: 74px; height: 74px; --p: 1; }
.pt-ring svg { display: block; width: 100%; height: 100%; transform: rotate(-90deg); }
.pt-ring circle { fill: none; stroke-width: 5; }
.pt-ring-bg { stroke: #e3d8bf; }
.pt-ring-p { stroke: var(--ft-green); stroke-linecap: round; stroke-dasharray: 100px; stroke-dashoffset: calc((1 - var(--p)) * 100px); }
.pt-ring.party-hurry .pt-ring-p { stroke: #c4471f; }
.pt-ring-n { position: absolute; inset: 0; display: grid; place-items: center; color: var(--ft-ink); font-family: var(--pt-serif); font-size: 26px; font-weight: 700; font-variant-numeric: lining-nums tabular-nums; }

/* the four tiles */
.pt-tiles { flex: 1 0 auto; display: grid; grid-template-columns: minmax(0, 1fr); grid-auto-rows: minmax(64px, 1fr); gap: 12px; margin: 0; padding: 0 0 6px; list-style: none; }
.pt-tile { position: relative; display: flex; align-items: center; gap: 16px; box-sizing: border-box; width: 100%; min-height: 64px; margin: 0; padding: 14px 18px; border: 0; border-radius: 22px; color: var(--ft-ink); font-family: inherit; font-size: clamp(16px, 4.3vw, 20px); font-weight: 500; line-height: 1.35; text-align: left; cursor: pointer; box-shadow: 0 6px 0 rgba(8, 16, 40, 0.55); }
.pt-t0 { background: #93a8e3; }
.pt-t1 { background: #8fd19c; }
.pt-t2 { background: #f2dc72; }
.pt-t3 { background: #f4a96f; }
.pt-tl { display: grid; place-items: center; flex: none; width: 48px; height: 48px; border-radius: 12px; background: rgba(255, 255, 255, 0.55); color: var(--ft-ink); font-family: var(--pt-serif); font-size: 26px; font-weight: 700; }
.pt-tt { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.pt-tile .q-code { margin: 8px 0 0; }
button.pt-tile:hover:not(:disabled) { filter: brightness(1.06); }
button.pt-tile:disabled { cursor: default; }
.pt-tile.is-mine { box-shadow: inset 0 0 0 4px var(--ft-ink), 0 6px 0 rgba(8, 16, 40, 0.55); }
.pt-ttag { display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 6px 12px; border-radius: 999px; background: var(--ft-ink); color: #fff; font-size: 13px; font-weight: 800; line-height: 1.2; }
.pt-ttag svg { flex: none; }
.pt-tile .party-dots { display: inline-flex; flex: none; }
.pt-tiles-rev { flex: none; grid-auto-rows: auto; }
.pt-tiles-rev .pt-tile { cursor: default; flex-wrap: wrap; }
.pt-tiles-rev .pt-tt { flex-basis: 50%; }
.pt-tile.is-right { box-shadow: inset 0 0 0 4px var(--ft-ink), 0 0 0 3px #fff, 0 6px 0 rgba(8, 16, 40, 0.55); font-weight: 700; }
.pt-tile.is-dim { background: #22345f; color: #e3e8f3; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.28); }
.pt-tile.is-dim .pt-tl { background: rgba(255, 255, 255, 0.12); color: #fff; }
.pt-tile.is-dim .pt-ttag { background: #fff; color: var(--ft-ink); }

/* foot status line */
.pt-mystatus { margin: 0; color: #fff; font-size: 15px; font-weight: 800; text-align: center; }
.pt-mystatus:empty { display: none; }
.pt-answered { display: flex; align-items: center; gap: 12px; margin: 0; padding: 8px 16px 8px 8px; border-radius: 22px; background: rgba(8, 16, 40, 0.6); color: #fff; font-size: 15px; line-height: 1.4; }
.pt-answered > .party-av { width: 34px; height: 34px; font-size: 12px; }
.pt-answered .party-dots:empty { display: none; }
.pt-standing::before { content: ' \\00b7  '; }
.pt-qfoot .party-live:empty { display: none; }

/* reveal */
.pt-result { display: flex; flex-direction: column; gap: 10px; padding: 20px 26px; }
.pt-result-h { margin: 0; color: var(--ft-ink); font-family: var(--pt-serif); font-size: clamp(1.45rem, 5.4vw, 2.2rem); font-weight: 700; line-height: 1.15; font-variant-numeric: lining-nums; }
.pt-on-navy { color: #fff; }
.pt-table .pt-rq { margin: 2px 0 0; color: #fff; font-size: clamp(16px, 4.2vw, 19px); font-weight: 600; line-height: 1.45; }
.pt-why { padding: 16px 20px; border-radius: 20px; background: rgba(8, 16, 40, 0.5); }
.pt-table .party-why { margin: 6px 0 0; color: #fff; font-size: 16px; line-height: 1.6; }
.pt-result .party-pts { margin: 0; color: var(--ft-ink); }
.pt-result .party-pts > span { border-color: #b7aa8b; color: var(--ft-ink); }
.pt-result .party-pts .party-pts-base { border-color: var(--ft-ink); }
.pt-result .party-lead { margin: 0; border-left: 4px solid var(--ft-or); border-radius: 0 10px 10px 0; background: rgba(243, 162, 101, 0.2); color: var(--ft-ink); }
.pt-table .party-host-hint { margin: 0; color: var(--ft-soft); font-size: 14px; text-align: center; }
.pt-table .party-wait { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 0; padding: 14px 20px; border: 0; border-radius: 999px; background: var(--ft-pill); color: #fff; font-size: 16px; font-weight: 700; line-height: 1.4; text-align: center; }

/* leaderboard */
.pt-side-head .pt-side-note { text-transform: lowercase; }
.pt-table .pt-lb { list-style: none; display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; border: 0; }
.pt-table .pt-lb-row { display: flex; align-items: center; justify-content: flex-start; gap: 10px; padding: 9px 14px 9px 10px; border: 0; border-radius: 16px; background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 16px; }
.pt-lb-row.is-me { box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.55); }
.pt-rank { flex: none; width: 16px; color: var(--ft-soft); font-size: 14px; text-align: center; font-variant-numeric: lining-nums tabular-nums; }
.pt-lb .party-av { width: 40px; height: 40px; font-size: 13px; margin: 0; }
.pt-lb-mid { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.pt-lb .party-pname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
.pt-lb .party-pname small { color: var(--ft-soft); font-size: 12.5px; font-weight: 600; }
.pt-bar { height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.16); overflow: hidden; }
.pt-bar i { display: block; height: 100%; border-radius: inherit; background: oklch(0.84 0.1 calc(var(--h) * 1deg)); }
.pt-table .party-pscore { flex: none; color: #fff; font-family: var(--pt-serif); font-size: 23px; font-weight: 700; font-variant-numeric: lining-nums tabular-nums; }
.pt-table .party-combo { border-color: var(--ft-yel); color: var(--ft-yel); }
.pt-table .party-gain { color: var(--ft-yel); font-family: var(--pt-serif); }
.pt-table .pt-lb-row.is-out .party-pname { text-decoration: line-through; }

/* hand-off */
.pt-hand { gap: 18px; }
.pt-bigav .party-av { width: clamp(120px, 26vmin, 190px); height: clamp(120px, 26vmin, 190px); font-size: clamp(40px, 9vmin, 64px); box-shadow: 0 0 0 10px rgba(255, 255, 255, 0.2), 0 18px 40px rgba(4, 10, 30, 0.4); }
.pt-hand-h { margin: 0; color: #fff; font-family: var(--pt-serif); font-size: clamp(2.1rem, 8vw, 4.6rem); font-weight: 700; line-height: 1.05; text-wrap: balance; }
.pt-hand .pt-lead { text-align: center; }
.pt-spills { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 6px 0 0; padding: 0; }
.pt-table .pt-spill { justify-content: flex-start; gap: 9px; padding: 4px 16px 4px 4px; border: 1px solid rgba(255, 255, 255, 0.1); font-size: 15px; }
.pt-table .pt-spill .party-av { width: 32px; height: 32px; font-size: 11.5px; box-shadow: none; }
.pt-table .pt-spill .party-pscore { color: var(--ft-soft); font-family: inherit; font-size: 15px; }
.pt-spill.is-turn { box-shadow: inset 0 0 0 2px var(--ft-yel); }

/* board */
.pt-table .party-board-wrap { margin: 4px 0 8px; }
.pt-table .party-board { border-spacing: 8px; }
.pt-table .party-board th { color: var(--ft-soft); font-size: 12.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; }
@media (max-width: 599px) { .pt-table .party-board { border-spacing: 5px; } .pt-table .party-board th { font-size: 11px; letter-spacing: 0; text-transform: none; overflow-wrap: normal; word-break: normal; hyphens: auto; line-height: 1.25; } }
.pt-table .party-cell { min-height: 58px; border: 0; border-radius: 14px; background: var(--ft-cream); color: var(--ft-ink); font-family: var(--pt-serif); font-size: clamp(18px, 4.6vw, 26px); font-weight: 700; box-shadow: 0 4px 0 rgba(8, 16, 40, 0.55); font-variant-numeric: lining-nums tabular-nums; }
.pt-table button.party-cell:is(:hover, :active):not(:disabled) { background: #fff; border: 0; }
.pt-table button.party-cell:disabled { background: #e9e1cc; }
.pt-table .party-cell.is-used { background: transparent; border: 2px dashed rgba(255, 255, 255, 0.3); box-shadow: none; }
.pt-table .party-cell.just-used::before { color: #fff; }

/* finale intro and the winner */
.pt-stand-card { flex: none; }
.pt-overscr .pt-main { align-items: flex-start; }
.pt-win { font-size: clamp(2.3rem, 8.5vw, 4.4rem); }
.pt-table .party-podium { width: 100%; margin: 10px 0 4px; }
.pt-table .party-step-name { color: #fff; }
.pt-table .party-step-score { color: var(--ft-soft); }
.pt-table .party-step .party-av { width: 46px; height: 46px; font-size: 15px; }
.pt-table .party-step-1 .party-av { width: 60px; height: 60px; font-size: 19px; }
.pt-table .party-step-block { border: 0; border-radius: 14px 14px 0 0; background: var(--ft-cream); color: var(--ft-ink); font-family: var(--pt-serif); }
.pt-table .party-step-1 .party-step-block { border: 0; background: var(--ft-yel); }
.pt-awards { width: 100%; }
.pt-awards .party-sub { margin: 0 0 4px; color: var(--ft-soft); font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
.pt-table .party-award { border-bottom-color: rgba(255, 255, 255, 0.12); color: #fff; }
.pt-table .party-award:last-child { border-bottom: 0; }
.pt-table .party-award-ico { border-color: var(--ft-yel); color: var(--ft-yel); }
.pt-over-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 20px; }

@media (prefers-reduced-motion: no-preference) {
  .pt-ring-p { transition: stroke-dashoffset 0.25s linear, stroke 0.3s; }
  .pt-ring.party-hurry .pt-ring-n { animation: pf-throb 1s ease-in-out infinite; }
  .pt-tile.party-shake { animation: pf-shake 0.42s ease-in-out; }
  .pt-tiles-rev .pt-tile.is-dim { animation: pt-dim 0.6s ease-out both; }
  .pt-tiles-rev .pt-tile.is-right { animation: pf-right 0.6s ease-out 0.2s both; }
  .pt-tile .pt-ttag { animation: pf-pop 0.4s cubic-bezier(.2,.9,.3,1.4) both; }
}
@keyframes pt-dim { 0% { filter: brightness(1.6) saturate(0.6); } 100% { filter: none; } }

@media (min-width: 900px) {
  .pt-play { display: grid; grid-template-columns: minmax(0, 1fr) minmax(290px, 340px); grid-template-rows: minmax(0, 1fr) auto; grid-template-areas: "main side" "foot side"; column-gap: 28px; row-gap: 12px; overflow: hidden; padding: 4px 36px 6px; }
  .pt-main { grid-area: main; min-height: 0; overflow-y: auto; overscroll-behavior: contain; margin: 0 -16px; padding: 4px 16px 8px; }
  .pt-play > .pt-foot { grid-area: foot; position: static; margin: 0; padding: 0; background: none; }
  .pt-qscr .pt-side, .pt-side { grid-area: side; display: flex; flex-direction: column; min-height: 0; margin: 0; }
  .pt-side .party-live { flex: 1; min-height: 0; overflow-y: auto; }
  .pt-side-prog { display: block; margin-top: auto; padding-top: 16px; }
  .pt-prog-top { display: none; }
  .pt-qscr .pt-tiles, .pt-tiles-rev { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
  .pt-tile { padding: 18px 22px; }
  .pt-qcard { padding: 20px 34px; gap: 22px; }
  .pt-ring { width: 82px; height: 82px; }
  .pt-answered { align-self: flex-start; background: none; padding: 4px 0; }
  .pt-play > .pt-foot .pt-cta-wide { width: auto; min-width: 280px; align-self: center; }
  .pt-overscr .pt-main, .pt-standscr .pt-main { justify-content: safe center; }
  .pt-standscr .pt-stand-card { max-width: 720px; }
}
@media (max-width: 899px) and (min-width: 600px) { .pt-play { max-width: 680px; } }
@media (max-width: 899px) and (max-height: 700px) { .pt-tile { padding: 10px 14px; gap: 12px; } .pt-tl { width: 40px; height: 40px; font-size: 22px; } .pt-qcard { padding: 14px 20px; gap: 12px; } .pt-ring { width: 60px; height: 60px; } .pt-ring-n { font-size: 21px; } }
`;

export function partyPlayCss() {
  if (document.getElementById('pt-play-css')) return;
  const style = document.createElement('style');
  style.id = 'pt-play-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
