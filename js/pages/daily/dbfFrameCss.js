// The Daily Buffet, part 1: the green table (the game frame's main, .dbf-table, or the /daily/
// play area, .dbf-desk), the top bar, the cream sheet, the dateline and masthead, the footer
// line, buttons, links and the boxed side panels. FIXED COLOURS, a documented exception like
// Flashcards and Sudden Death: the same in every colour theme, light and dark. Sheet rules sit
// under #dbf so they outweigh #seo-static's ID rules on /daily/. Theme tokens are restated on
// the sheet so shared pieces (Report this question) read as ink on paper.
export const SERIF = "'Playfair Display', 'QB Lining', Georgia, serif";
export const SANS = "Nunito, system-ui, sans-serif";

export const DBF_FRAME_CSS = `
.dbf-table, .dbf-desk { --d-green: #45a047; --d-paper: #f1e9d8; --d-paper2: #e4d9c1; --d-ink: #1b1a17; --d-mid: #4b463d; --d-ok: #22622a; --d-okfill: #3f9a45; --d-okbg: #dcead2; --d-bad: #a3300b; --d-badfill: #c8441c; --d-badbg: #f6ddcf; }
.game-screen.dbf-table { --text: #1b1a17; --text-mid: #4b463d; --bg: #f1e9d8; --subtle: #e4d9c1; --surface: #f1e9d8; --border: rgba(27, 26, 23, 0.25); --border-mid: rgba(27, 26, 23, 0.55); --link: #1b1a17;
  color-scheme: light; color: var(--d-ink); background-color: var(--d-green); background-image: radial-gradient(90vmax 60vmax at 50% 30%, #4dac4e, transparent 70%); }
.dbf-desk { padding: 18px 12px 22px; background: #45a047; }
.dbf-desk > #quiz-meta:empty { display: none; }
.game-screen.dbf-desk { padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
.dbf-table .gs-bar { max-width: none; min-height: 60px; padding: 8px 28px; gap: 14px; border: 0; }
.dbf-table .gs-info { flex-wrap: nowrap; gap: 16px; color: var(--d-ink); }
.dbf-brand { display: flex; align-items: baseline; gap: 12px; min-width: 0; margin-right: auto; }
.dbf-logo { flex: none; font: 600 21px/1.2 ${SERIF}; color: var(--d-ink); }
.dbf-slash { flex: none; font-size: 17px; color: var(--d-ink); }
.dbf-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 15px/1.3 ${SANS}; color: var(--d-ink); }
.dbf-mt { display: none; }
.dbf-table .gs-bar #quiz-meta { flex: none; display: block; margin: 0; font: 700 15px/1.3 ${SANS}; color: var(--d-ink); white-space: nowrap; }
.dbf-table .gs-bar #quiz-meta:empty { display: none; }
.dbf-table .gs-exit { min-height: 44px; padding: 6px 16px; border: 1.5px solid var(--d-ink); background: transparent; color: var(--d-ink); font: 700 15px/1 ${SANS}; }
.dbf-table .gs-exit:is(:hover, :focus-visible) { background: rgba(27, 26, 23, 0.1); border-color: var(--d-ink); }
.dbf-table .gs-exit:focus-visible { outline: 3px solid var(--d-ink); outline-offset: 2px; }
.dbf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.gs-fit.dbf-box { zoom: 1; --gs-k: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 6px clamp(12px, 4vw, 64px) 22px; }
.dbf-box > #dbf { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: center; }

#dbf { --text: #1b1a17; --text-mid: #4b463d; --bg: #f1e9d8; --subtle: #e4d9c1; --surface: #f1e9d8; --border: rgba(27, 26, 23, 0.25); --border-mid: rgba(27, 26, 23, 0.55); --link: #1b1a17; color-scheme: light; font-variant-numeric: lining-nums; }
#dbf .dbf-wait { margin: 0 auto; padding: 18px 22px; max-width: 520px; background: var(--d-paper); color: var(--d-ink); font: 600 17px/1.5 ${SANS}; }
#dbf .dbf-sheet { box-sizing: border-box; width: 100%; max-width: 1170px; margin: 0 auto; display: flex; flex-direction: column; padding: 24px 36px 16px; background: var(--d-paper); color: var(--d-ink); font-family: ${SANS}; box-shadow: 0 16px 38px rgba(16, 52, 18, 0.4); text-align: left; }
.dbf-box #dbf .dbf-sheet { flex: 1 1 auto; min-height: 0; }
.dbf-box #dbf .dbf-front { flex: 0 1 auto; max-width: 1010px; }
#dbf :is(p, h2, h3, ol) { margin: 0; }
#dbf .dbf-narrow { display: none; }
#dbf .dbf-dateline { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; padding-bottom: 10px; border-bottom: 1px solid var(--d-ink); font: 800 12px/1.3 ${SANS}; letter-spacing: 0.13em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-dateline > span { min-width: 0; }
#dbf .dbf-dateline > span:not(.dbf-ed) { flex: none; white-space: nowrap; }
#dbf .dbf-ed { flex: 0 1 auto; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#dbf .dbf-mast { margin: 10px 0 0; text-align: center; font: 600 clamp(40px, 6.2vw, 76px)/1.05 ${SERIF}; letter-spacing: -0.01em; color: var(--d-ink); }
#dbf .dbf-slogan { margin: 4px 0 12px; text-align: center; font: 800 12px/1.4 ${SANS}; letter-spacing: 0.15em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-dbl { height: 3px; border-top: 3px solid var(--d-ink); border-bottom: 1px solid var(--d-ink); }
#dbf .dbf-head-c .dbf-dateline { padding-bottom: 12px; border: 0; align-items: center; }
#dbf .dbf-mast-c { font: 600 30px/1.1 ${SERIF}; letter-spacing: 0; text-transform: none; text-align: center; white-space: nowrap; }
#dbf .dbf-foot { flex: none; display: flex; justify-content: space-between; gap: 14px; margin-top: 12px; padding-top: 9px; border-top: 1px solid var(--d-ink); font: 800 11.5px/1.4 ${SANS}; letter-spacing: 0.13em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-lab { font: 800 12px/1.4 ${SANS}; letter-spacing: 0.14em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-small { font: 400 14.5px/1.5 ${SANS}; color: var(--d-mid); }
#dbf .dbf-c { text-align: center; }
#dbf .dbf-status { margin-top: 14px; padding: 10px 14px; border: 1.5px solid var(--d-ink); font: 700 15.5px/1.5 ${SANS}; color: var(--d-ink); }

#dbf .dbf-cta { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border: 0; border-radius: 0; background: var(--d-ink); color: var(--d-paper); font: 800 17px/1.25 ${SANS}; text-align: center; text-decoration: none; cursor: pointer; box-shadow: 6px 6px 0 var(--d-green); }
#dbf .dbf-cta:hover:not(:disabled) { background: #000; }
#dbf .dbf-cta:disabled { background: transparent; color: var(--d-mid); border: 1.5px dashed var(--d-mid); box-shadow: none; cursor: not-allowed; }
#dbf .dbf-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 24px; border: 1.5px solid var(--d-ink); border-radius: 0; background: transparent; color: var(--d-ink); font: 800 17px/1.25 ${SANS}; cursor: pointer; }
#dbf .dbf-btn:hover { background: rgba(27, 26, 23, 0.07); }
#dbf :is(.dbf-link, a.dbf-link) { display: inline-flex; align-items: center; min-height: 44px; padding: 0; border: 0; background: none; color: var(--d-ink); font: 700 16px/1.3 ${SANS}; text-align: left; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; cursor: pointer; }
#dbf .dbf-link[aria-pressed="true"] { text-decoration-style: dotted; }
#dbf :is(button, a, summary, [tabindex]):focus-visible { outline: 3px solid var(--d-ink); outline-offset: 3px; }
#dbf .dbf-stem:focus:not(:focus-visible) { outline: none; }

#dbf .dbf-panel { padding: 11px 14px 13px; border: 1.5px solid var(--d-ink); }
#dbf .dbf-pt { margin: 0 0 9px; padding-bottom: 7px; border-bottom: 1.5px solid var(--d-ink); text-align: center; font: 800 12px/1.3 ${SANS}; letter-spacing: 0.15em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-bigrow { display: flex; align-items: flex-end; gap: 8px; margin-bottom: 6px; }
#dbf .dbf-big { font: 600 52px/0.9 ${SERIF}; color: var(--d-ink); }
#dbf .dbf-unit { padding-bottom: 4px; font: 700 15px/1.25 ${SANS}; color: var(--d-ink); }
#dbf .dbf-clock { text-align: center; font: 600 42px/1.1 ${SERIF}; color: var(--d-ink); font-variant-numeric: lining-nums tabular-nums; }
#dbf .dbf-sqs { display: inline-flex; flex-wrap: wrap; gap: 6px; }
#dbf .dbf-sq { width: 34px; height: 14px; box-sizing: border-box; border: 1.5px solid var(--d-ink); }
#dbf .dbf-sq.is-r { background: var(--d-okfill); }
#dbf .dbf-sq.is-m { background: repeating-linear-gradient(135deg, var(--d-badfill) 0 3px, #8c2a09 3px 5px); }
#dbf .dbf-sq.is-cur { background: var(--d-ink); }
#dbf .dbf-runbox .dbf-sqs { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
#dbf .dbf-runbox .dbf-sq { width: auto; height: 26px; }
[data-color="neon"] #dbf :is(h1, h2, h3) { color: var(--d-ink) !important; text-shadow: none; animation: none; }
[data-color="neon"] #dbf a:is(:hover, :focus-visible), [data-color="neon"] .dbf-table .gs-bar a:hover { color: var(--d-ink) !important; text-shadow: none; }
`;
