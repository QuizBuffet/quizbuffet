// Sudden Death scoreboard, the question screen: a status row on phones (hearts and Run so far),
// the cream question card (timer ring, chips, #id and flag, the stem in a box that scrolls on its
// own), the answer tiles (stacked on phones, 2 by 2 from 700px), the lifelines pinned at the
// bottom, and from 1100px a side column (Run so far, Difficulty, Record). Fixed colours (see
// sdbFrameCss.js). Nothing here scrolls the frame: the card and the tiles shrink and scroll.
export const SDB_PLAY_CSS = `
.sdb-play { flex: 1; min-height: 0; width: 100%; max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 14px 16px 12px; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); gap: 12px; }
.sdb-prow { display: flex; align-items: center; gap: 10px; min-width: 0; }
.sdb-prow .sdb-sqs { flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(15, minmax(0, 14px)); justify-content: end; gap: 3px; }
.sdb-prow .sdb-sq { height: 18px; border-radius: 3px; }
.sdb-sq { background: rgba(246, 239, 223, 0.2); }
.sdb-sq:nth-child(10n + 6), .sdb-sq:nth-child(10n + 7), .sdb-sq:nth-child(10n + 8), .sdb-sq:nth-child(10n + 9), .sdb-sq:nth-child(10n + 10) { background: rgba(246, 239, 223, 0.13); }
.sdb-sq.sdb-sq-r { background: var(--sb-cream); }
.sdb-sq.sdb-sq-m { background: var(--sb-or); }
.sdb-sq.sdb-sq-x { background: #ff8a6b; }
.sdb-main { min-height: 0; display: flex; flex-direction: column; gap: 12px; }
.sdb-qcard { flex: 0 3 auto; min-height: 112px; display: flex; gap: 18px; box-sizing: border-box; padding: 18px 20px; border-radius: 22px; background: var(--sb-cream); color: var(--sb-ink); box-shadow: 0 12px 30px rgba(8, 16, 44, 0.3); overflow: hidden; }
.sdb-qbody { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 12px; }
.sdb-qhead { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.sdb-qchip { max-width: 100%; box-sizing: border-box; }
.sdb-qchip { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 6px 13px; border: 1.5px solid #b3a78d; border-radius: 999px; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.sdb-diff { flex: none; padding: 7px 13px; border-radius: 999px; background: var(--sb-or); color: var(--sb-ink); font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.sdb-qid { flex: none; margin-left: auto; display: flex; align-items: center; font-size: 13px; font-weight: 700; color: var(--sb-mut); }
.sdb-flag { display: grid; place-items: center; width: 44px; height: 44px; margin: -10px -12px -10px -6px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--sb-mut); cursor: pointer; }
.sdb-flag:hover { background: #ece2cb; }
.sdb-flag.is-on { color: var(--sb-red); }
.sdb-flag.is-on svg path { fill: currentColor; }
.sdb-qtext { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.sdb-stem { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: clamp(1.3rem, 1.6vw + 0.75rem, 2.15rem); line-height: 1.2; overflow-wrap: anywhere; }
.sdb-stem.sdb-long { font-size: clamp(1.15rem, 1vw + 0.75rem, 1.6rem); line-height: 1.3; }
.sdb-stem.sdb-xlong { font-size: clamp(1.02rem, 0.5vw + 0.8rem, 1.25rem); line-height: 1.4; }
.sdb-code { margin: 10px 0 0; padding: 10px 12px; border-radius: 10px; background: #ece2cb; color: var(--sb-ink); font-size: 14px; line-height: 1.45; white-space: pre; overflow-x: auto; }
.sdb-code-a { margin-top: 6px; font-size: 13px; font-weight: 500; }
.sdb-hint { margin: 12px 0 0; padding: 10px 12px; border-left: 4px solid var(--sb-or); border-radius: 6px; background: #fbf6ea; color: var(--sb-ink); font-size: 16px; line-height: 1.5; }
.sdb-ring { --sdb-left: 1; position: relative; flex: none; width: 72px; height: 72px; }
.sdb-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.sdb-ring circle { fill: none; stroke-width: 4.5; }
.sdb-ring-t { stroke: rgba(28, 41, 71, 0.12); }
.sdb-ring-p { stroke: var(--sb-or); stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--sdb-left) * 100); }
.sdb-ring.is-low .sdb-ring-p { stroke: var(--sb-tom); }
.sdb-ring-n { position: absolute; inset: 0; display: grid; place-items: center; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-size: 25px; font-weight: 700; color: var(--sb-ink); }
.sdb-tiles { flex: 0 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: grid; grid-template-columns: minmax(0, 1fr); grid-auto-rows: max-content; max-height: 62%; gap: 10px; padding: 2px; margin: -2px; }
.sdb-tile { display: flex; align-items: center; gap: 14px; min-height: 60px; box-sizing: border-box; padding: 12px 16px; border: 2px solid transparent; border-radius: 18px; background: var(--sb-cream); color: var(--sb-ink); font-family: inherit; font-size: 17px; font-weight: 700; line-height: 1.35; text-align: left; cursor: pointer; box-shadow: 0 6px 16px rgba(8, 16, 44, 0.22); }
.sdb-tile:hover:not(:disabled) { border-color: var(--sb-or); }
.sdb-tile:disabled { cursor: default; }
.sdb-let { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border: 1.5px solid #b3a78d; border-radius: 50%; font-size: 15px; font-weight: 800; }
.sdb-ttext { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.sdb-tag { flex: none; display: inline-flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 800; }
.sdb-tag:empty { display: none; }
.sdb-tile.sdb-right { border-color: var(--sb-green); background: #e3f0e5; }
.sdb-right .sdb-let { border-color: var(--sb-green); background: var(--sb-green); color: #fff; }
.sdb-right .sdb-tag { color: var(--sb-green); }
.sdb-tile.sdb-wrong { border-color: var(--sb-red); background: #fbe3da; }
.sdb-wrong .sdb-let { border-color: var(--sb-red); background: var(--sb-red); color: #fff; }
.sdb-wrong .sdb-tag { color: var(--sb-red); }
.sdb-tile.sdb-out { border: 2px dashed rgba(255, 255, 255, 0.4); background: transparent; color: var(--sb-soft); box-shadow: none; }
.sdb-out .sdb-let { border-color: rgba(255, 255, 255, 0.5); }
.sdb-out .sdb-ttext { text-decoration: line-through; }
.sdb-life { flex: none; margin-top: auto; display: flex; align-items: center; gap: 12px; }
.sdb-life-lab { display: none; }
.sdb-lifes { flex: 1; display: flex; gap: 10px; }
.sdb-lifebtn { flex: 1 1 0; min-height: 52px; padding: 0 10px; font-size: 17px; }
.sdb-life-skip:not(:disabled) { border-color: var(--sb-or); background: var(--sb-or); color: var(--sb-ink); }
.sdb-life-skip:is(:hover, :focus-visible):not(:disabled) { background: #f5b552; border-color: #f5b552; }
.sdb-lifebtn:disabled { border-style: dashed; border-color: rgba(255, 255, 255, 0.4); color: var(--sb-soft); text-decoration: line-through; cursor: default; }
.sdb-keys { display: none; margin-left: auto; font-size: 14px; color: var(--sb-soft); white-space: nowrap; }
@media (hover: hover) and (pointer: fine) and (min-width: 700px) { .sdb-keys { display: block; } }
.sdb-side { display: none; }
.sdb-sqs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
.sdb-side .sdb-sq { height: 24px; border-radius: 6px; }
.sdb-tchips { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
.sdb-tchip { padding: 6px 12px; border: 1.5px solid rgba(255, 255, 255, 0.35); border-radius: 999px; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--sb-soft); }
.sdb-tchip.is-on { border-color: var(--sb-text); background: rgba(255, 255, 255, 0.14); color: var(--sb-text); }
.sdb-srec { margin-top: auto; text-align: center; }
.sdb-srec-n { margin: 8px 0 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 58px; line-height: 1; color: var(--sb-text); }
.sdb-srec .sdb-cap { margin-top: 6px; }
@media (prefers-reduced-motion: no-preference) {
  .sdb-ring-p { transition: stroke-dashoffset 0.25s linear; }
  .sdb-tile { transition: border-color 0.15s, transform 0.15s; }
  .sdb-tile:hover:not(:disabled) { transform: translateY(-1px); }
}
@media (min-width: 700px) { .sdb-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } .sdb-tile { min-height: 76px; padding: 14px 20px; font-size: 18px; } }
@media (min-width: 700px) and (min-height: 700px) { .sdb-qcard { padding: 26px 30px; } .sdb-ring { width: 84px; height: 84px; } .sdb-ring-n { font-size: 28px; } .sdb-tile { min-height: 96px; } }
@media (min-width: 900px) {
  .sdb-play { grid-template-rows: minmax(0, 1fr); max-width: 940px; padding: 22px 32px 18px; }
  .sdb-prow { display: none; }
  .sdb-main { gap: 16px; }
  .sdb-life { gap: 14px; }
  .sdb-life-lab { display: block; }
  .sdb-lifes { flex: none; }
  .sdb-lifebtn { flex: none; min-width: 96px; padding: 0 24px; }
}
@media (min-width: 1100px) {
  .sdb-play { max-width: 1300px; grid-template-columns: minmax(0, 1fr) 320px; gap: 28px; padding: 26px 40px 20px; }
  .sdb-side { min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; }
}
@media (max-width: 420px) { .sdb-play { padding: 10px 12px 10px; gap: 10px; } .sdb-main { gap: 10px; } .sdb-qcard { padding: 14px; gap: 12px; } .sdb-ring { width: 56px; height: 56px; } .sdb-ring-n { font-size: 21px; } .sdb-tile { padding: 9px 12px; gap: 10px; font-size: 16px; } .sdb-let { width: 34px; height: 34px; } .sdb-qchip { font-size: 11px; padding: 5px 10px; } .sdb-diff { font-size: 11px; padding: 6px 10px; } }
@media (max-height: 700px) and (max-width: 899px) { .sdb-tile { min-height: 50px; } .sdb-lifebtn { min-height: 48px; } }
`;
