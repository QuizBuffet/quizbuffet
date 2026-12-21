// Sudden Death scoreboard, the rules, heart-saved and run-over screens. Phones: one column that
// scrolls inside the frame with the buttons pinned at its bottom (sticky); the two wrapper
// columns (.sdb-l, .sdb-r) dissolve (display: contents) and order puts the pieces in the phone
// mockups' order. From 900px: two columns, the copy beside the record card (rules) or the
// streak beside the question card (heart-saved, run over), the card scrolling on its own.
// Fixed colours (see sdbFrameCss.js).
export const SDB_PAGE_CSS = `
.sdb-page { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; width: 100%; max-width: 1240px; margin: 0 auto; box-sizing: border-box; padding: 20px 20px 0; display: flex; flex-direction: column; gap: 18px; }
.sdb-l, .sdb-r { display: contents; }
.sdb-head, .sdb-end .sdb-chip { order: 1; }
.sdb-big, .sdb-rec { order: 2; }
.sdb-band, .sdb-facts { order: 3; }
.sdb-stats4 { order: 4; }
.sdb-newrec { order: 5; }
.sdb-qend { order: 6; }
.sdb-acts { order: 7; position: sticky; bottom: 0; z-index: 1; margin-top: auto; padding: 14px 0 16px; display: flex; flex-direction: column; align-items: stretch; gap: 10px; background: linear-gradient(rgba(28, 46, 105, 0), #1c2e69 18px); }
.sdb-head { display: flex; flex-direction: column; gap: 14px; }
.sdb-h { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: clamp(3.3rem, 6.4vw, 6.4rem); line-height: 0.98; color: var(--sb-text); }
.sdb-h i, .sdb-pname i { font-style: italic; }
.sdb-lead { margin: 0; max-width: 32em; font-size: 1.12rem; line-height: 1.5; color: var(--sb-soft); }
.sdb-facts { display: flex; flex-direction: column; }
.sdb-fact { padding: 12px 0; border-top: 1px solid rgba(255, 255, 255, 0.2); }
.sdb-fact:first-child { border-top: 0; padding-top: 0; }
.sdb-fact-v { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin: 6px 0 0; font-size: 16px; font-weight: 800; color: var(--sb-text); }
.sdb-fact-n { margin: 3px 0 0; font-size: 15px; line-height: 1.45; color: var(--sb-soft); }
.sdb-intro .sdb-cta { order: 2; }
.sdb-intro .sdb-timer { order: 1; align-self: center; }
.sdb-intro .sdb-alt { order: 3; align-self: center; }
.sdb-rec .sdb-rec-main { display: flex; align-items: center; gap: 22px; margin-top: 8px; }
.sdb-rec-n { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 4.6rem; line-height: 0.95; color: var(--sb-gold); text-shadow: 0 0 36px rgba(250, 208, 106, 0.3); }
.sdb-rec-s { margin: 0; font-size: 17px; font-weight: 700; line-height: 1.4; color: var(--sb-text); }
.sdb-rows { margin: 16px 0 0; }
.sdb-row { display: flex; justify-content: space-between; gap: 14px; padding: 10px 0 0; margin-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.2); font-size: 15px; }
.sdb-row dt { color: var(--sb-soft); }
.sdb-row dd { margin: 0; font-weight: 800; color: var(--sb-text); text-align: right; }
.sdb-big { display: flex; align-items: flex-end; gap: 14px; padding-top: 14px; }
.sdb-big-n { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 6.4rem; line-height: 0.82; color: var(--sb-text); }
.sdb-big-l { margin: 0 0 4px; font-size: 20px; font-weight: 700; color: var(--sb-text); }
.sdb-band { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-style: italic; font-weight: 700; font-size: clamp(2rem, 4.4vw, 4.4rem); line-height: 1.05; color: var(--sb-text); }
.sdb-stats4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.sdb-miss .sdb-stats4 { grid-template-columns: minmax(0, 1fr); }
.sdb-stat-n { margin: 4px 0 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 700; font-size: 34px; line-height: 1; color: var(--sb-text); }
.sdb-stat-h { display: flex; align-items: center; gap: 10px; margin: 6px 0 0; font-size: 16px; font-weight: 700; color: var(--sb-text); }
.sdb-newrec { margin: 0; font-size: 17px; font-weight: 800; color: var(--sb-gold); }
.sdb-qend { --text: #1c2947; --text-mid: #464c5c; --bg: #f6efdf; --subtle: #ece2cb; --border: #e2d6bd; --border-mid: #a89c82; --link: #1c2947;
  box-sizing: border-box; padding: 20px 22px; border-radius: 22px; background: var(--sb-cream); color: var(--sb-ink); box-shadow: 0 12px 30px rgba(8, 16, 44, 0.3); }
.sdb-qend .sdb-lab { color: var(--sb-mut); }
.sdb-qend-q { margin: 8px 0 12px; font-size: 18px; font-weight: 800; line-height: 1.35; overflow-wrap: anywhere; }
.sdb-qend .sdb-code { margin: 0 0 12px; }
.sdb-marks { margin: 0; padding: 0; list-style: none; }
.sdb-mark { display: flex; align-items: baseline; gap: 10px; padding: 10px 0; border-top: 1px solid var(--sb-rule); font-size: 16px; font-weight: 700; line-height: 1.4; }
.sdb-mark svg { flex: none; position: relative; top: 2px; }
.sdb-mark-t { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.sdb-mark.is-right { color: var(--sb-green); }
.sdb-mark.is-wrong { color: var(--sb-red); }
.sdb-mark-tag { flex: none; font-size: 14px; font-weight: 700; color: var(--sb-mut); }
.sdb-mark.is-right .sdb-mark-tag { color: var(--sb-green); }
.sdb-exp { margin: 12px 0 0; font-size: 15px; line-height: 1.55; color: #3d4354; }
.sdb-marks + .sdb-exp { padding-top: 12px; border-top: 1px solid var(--sb-rule); }
.sdb-exp b { color: var(--sb-ink); }
.sdb-note a, .sdb-qend a { color: var(--sb-ink); text-decoration: underline; text-underline-offset: 2px; }
.sdb-qend .rq { margin-top: 10px; }
.sdb-back svg { flex: none; }
.sdb-share .quiz-meta { margin: 0; color: inherit; font-size: inherit; }
.sdb-share a { display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; width: 100%; min-height: 56px; padding: 0 24px; border: 1.5px solid var(--sb-edge); border-radius: 999px; color: var(--sb-text); font-size: 17px; font-weight: 800; text-align: center; text-decoration: none; }
.sdb-share a:is(:hover, :focus-visible) { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.sdb-over .sdb-acts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.sdb-over .sdb-cta { grid-column: 1 / -1; }
.sdb-over .sdb-back, .sdb-over .sdb-share a { padding: 0 12px; font-size: 16px; }
@media (max-width: 899px) { .sdb-stats4 .sdb-lab { font-size: 10.5px; letter-spacing: 0.06em; line-height: 1.25; } .sdb-stats4 { align-items: end; } }
@media (max-width: 380px) { .sdb-big-n { font-size: 5.2rem; } .sdb-stat-n { font-size: 28px; } .sdb-stats4 .sdb-lab { font-size: 11px; letter-spacing: 0.08em; } }
@media (max-height: 700px) and (max-width: 899px) { .sdb-h { font-size: clamp(2.6rem, 13vw, 3.4rem); } .sdb-lead { font-size: 1rem; } .sdb-page { gap: 12px; padding-top: 14px; } .sdb-rec-n { font-size: 3.6rem; } .sdb-glass.sdb-rec { padding: 14px 18px; } .sdb-fact { padding: 8px 0; } .sdb-cta { min-height: 54px; } .sdb-pillbtn { min-height: 48px; } }
@media (min-width: 600px) and (max-width: 899px) { .sdb-page { max-width: 640px; } }
@media (min-width: 900px) {
  .sdb-page { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.85fr); grid-template-rows: minmax(0, 1fr); align-items: center; gap: 64px; padding: 28px 56px; }
  .sdb-l, .sdb-r { display: flex; flex-direction: column; gap: 22px; min-height: 0; }
  .sdb-acts { position: static; margin: 0; padding: 0; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 16px; background: none; }
  .sdb-intro .sdb-acts > * { order: 0; align-self: auto; }
  .sdb-head { padding-bottom: 24px; border-bottom: 1px solid rgba(255, 255, 255, 0.2); }
  .sdb-facts { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 30px; }
  .sdb-fact-v { flex-wrap: nowrap; white-space: nowrap; }
  .sdb-fact, .sdb-fact:first-child { padding: 0; border: 0; }
  .sdb-rec { padding: 30px 34px; }
  .sdb-rec .sdb-rec-main { flex-direction: column; align-items: flex-start; gap: 14px; }
  .sdb-rec-n { font-size: 8rem; line-height: 0.85; }
  .sdb-end { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: 56px; }
  .sdb-end .sdb-l { gap: 26px; }
  .sdb-end .sdb-r { max-height: 100%; }
  .sdb-big { flex-direction: column; align-items: flex-start; gap: 14px; }
  .sdb-big-n { font-size: clamp(7rem, 13vw, 11rem); }
  .sdb-stats4 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; padding-top: 22px; border-top: 1px solid rgba(255, 255, 255, 0.2); }
  .sdb-qend { flex: 0 1 auto; min-height: 140px; overflow-y: auto; overscroll-behavior: contain; padding: 24px 28px; }
  .sdb-over .sdb-acts { display: flex; }
  .sdb-over .sdb-back, .sdb-over .sdb-share a { padding: 0 24px; font-size: 17px; }
  .sdb-share a { width: auto; }
}
`;
