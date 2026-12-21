// The Daily Buffet, part 3: the front page (headline, italic deck, two drop-cap columns, the
// side panels; tilted a touch on wide screens), the late edition (kicker, headline, the three
// stat boxes, today's columns), and phones: under 720px the bar becomes a round Exit, the
// daily's name and the question count; the sheet is one column whose story and panels scroll
// together while the call to action stays pinned at the bottom. Short phones drop the footer.
import { SERIF, SANS } from './dbfFrameCss.js';

export const DBF_PAGE_CSS = `
#dbf .dbf-front .dbf-grid { grid-template-columns: minmax(0, 1fr) 244px; margin-top: 16px; }
#dbf .dbf-headline { margin-bottom: 10px; font: 600 clamp(28px, 3.3vw, 42px)/1.08 ${SERIF}; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-deck { margin-bottom: 14px; padding-bottom: 14px; border-bottom: 1px solid #8a8274; font: italic 400 clamp(17px, 1.7vw, 21px)/1.38 ${SERIF}; color: #34312b; }
#dbf .dbf-text { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 26px; }
#dbf .dbf-text p { font: 400 15.5px/1.58 ${SANS}; color: var(--d-ink); text-align: justify; hyphens: auto; }
#dbf .dbf-text p::first-letter { float: left; margin: 5px 8px 0 0; font: 600 3.3em/0.78 ${SERIF}; color: var(--d-ink); }
#dbf .dbf-flinks { display: flex; flex-direction: column; }
#dbf .dbf-flinks .dbf-link { min-height: 32px; }
#dbf .dbf-flinks:empty { display: none; }
@media (min-width: 900px) { .dbf-box #dbf .dbf-front, .dbf-desk #dbf .dbf-front { transform: rotate(-0.6deg); } }

#dbf .dbf-kicker { margin: 2px 0 8px; font: 800 13px/1.4 ${SANS}; letter-spacing: 0.14em; text-transform: uppercase; color: var(--d-bad); }
#dbf .dbf-rhead { margin-bottom: 12px; font: 600 clamp(34px, 4.4vw, 60px)/1.02 ${SERIF}; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-result .dbf-deck { margin-bottom: 16px; }
#dbf .dbf-result .dbf-status { margin: 0 0 14px; }
#dbf .dbf-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1.5px solid var(--d-ink); }
#dbf .dbf-stat { min-width: 0; padding: 12px 14px 10px; }
#dbf .dbf-stat + .dbf-stat { border-left: 1.5px solid var(--d-ink); }
#dbf .dbf-statv { display: flex; align-items: baseline; gap: 6px; margin-top: 4px; }
#dbf .dbf-statv b { font: 600 46px/1 ${SERIF}; color: var(--d-ink); }
#dbf .dbf-statv small { font: 600 20px/1 ${SERIF}; color: var(--d-ink); }
#dbf .dbf-result .dbf-grid { grid-template-columns: minmax(0, 1fr) minmax(280px, 380px); }
#dbf .dbf-colside { gap: 0; }
#dbf .dbf-cols-t { padding-bottom: 8px; border-bottom: 1.5px solid var(--d-ink); }
#dbf .dbf-cols-list { padding: 0; list-style: none; }
#dbf .dbf-col-item { display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 8px; padding: 10px 0 8px; border-bottom: 1px dotted var(--d-ink); }
#dbf .dbf-mark { padding-top: 3px; }
#dbf .dbf-mark.is-r { color: var(--d-ok); }
#dbf .dbf-mark.is-m { color: var(--d-bad); }
#dbf .dbf-col-q { font: 400 15px/1.45 ${SANS}; color: var(--d-ink); overflow-wrap: anywhere; }
#dbf .dbf-col-a span { display: block; }
#dbf .dbf-col-a { margin-top: 4px; font: 400 14px/1.45 ${SANS}; color: var(--d-mid); overflow-wrap: anywhere; }
#dbf .dbf-col-item .rq { margin-top: 0; font-size: 14px; }
#dbf .dbf-colside > .dbf-small { margin-top: 12px; }
#dbf .dbf-result .dbf-act { align-items: center; }
#dbf .dbf-share { display: flex; flex-wrap: wrap; align-items: center; gap: 0 20px; width: 100%; }
#dbf .dbf-copied:empty { display: none; }
#dbf .dbf-copied { width: 100%; }
#dbf .dbf-share-text { display: block; box-sizing: border-box; width: 100%; margin-top: 6px; padding: 8px; border: 1px solid var(--d-ink); background: #fffaf0; color: var(--d-ink); font: 14px/1.5 ui-monospace, Menlo, Consolas, monospace; }

@media (min-width: 720px) and (max-height: 820px) { .dbf-box #dbf .dbf-sheet { padding-top: 16px; } .dbf-box #dbf .dbf-mast { margin-top: 4px; font-size: 54px; } .dbf-box #dbf .dbf-slogan { margin-bottom: 8px; } .dbf-box #dbf .dbf-front .dbf-grid { margin-top: 10px; } .dbf-box #dbf .dbf-headline { font-size: 32px; } .dbf-box #dbf .dbf-deck { margin-bottom: 10px; padding-bottom: 10px; font-size: 18px; } .dbf-box #dbf .dbf-big { font-size: 42px; } .dbf-box #dbf .dbf-clock { font-size: 34px; } .dbf-box #dbf .dbf-runbox .dbf-sq { height: 20px; } .dbf-box #dbf .dbf-side { gap: 10px; } }
@media (max-width: 999px) { #dbf .dbf-grid { grid-template-columns: minmax(0, 1fr) 236px; column-gap: 20px; } #dbf .dbf-side { padding-left: 18px; } #dbf .dbf-sheet { padding: 20px 24px 14px; } }
@media (max-width: 719px) {
  .dbf-table .gs-bar { position: relative; min-height: 64px; padding: 8px 10px; }
  .dbf-table .gs-info { flex-direction: column; align-items: center; justify-content: center; gap: 0; padding: 0 50px; text-align: center; }
  .dbf-table .gs-exit { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; padding: 0; justify-content: center; border-radius: 50%; }
  .dbf-table .gs-exit span { display: none; }
  .dbf-table .gs-exit svg { width: 18px; height: 18px; }
  .dbf-brand { display: none; }
  .dbf-mt { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 800 17px/1.25 ${SANS}; color: var(--d-ink); }
  .dbf-table .gs-bar #quiz-meta { font-size: 14px; font-weight: 700; }
  .gs-fit.dbf-box { padding: 0 8px 8px; }
  .dbf-desk { padding: 12px 6px 16px; }
  #dbf .dbf-sheet { padding: 14px 15px 10px; }
  .dbf-box #dbf .dbf-front { flex: 1 1 auto; max-width: none; }
  #dbf .dbf-wide { display: none; }
  #dbf .dbf-narrow { display: inline; }
  #dbf .dbf-ed { display: none; }
  #dbf .dbf-dateline { font-size: 11px; letter-spacing: 0.1em; padding-bottom: 8px; }
  #dbf .dbf-head-c .dbf-dateline { padding-bottom: 8px; gap: 8px; }
  #dbf .dbf-mast-c { font-size: 19px; }
  #dbf .dbf-mast { margin-top: 8px; font-size: clamp(34px, 11vw, 46px); }
  #dbf .dbf-slogan { margin-bottom: 10px; font-size: 11px; letter-spacing: 0.1em; }
  #dbf .dbf-grid, #dbf .dbf-front .dbf-grid { display: flex; flex-direction: column; margin-top: 4px; }
  #dbf .dbf-front .dbf-grid { margin-top: 12px; }
  #dbf .dbf-flow { display: block; }
  .dbf-box #dbf .dbf-flow { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
  .dbf-box #dbf :is(.dbf-main, .dbf-side) { overflow: visible; }
  .dbf-box #dbf .dbf-main { padding-right: 0; }
  #dbf .dbf-side { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; margin-top: 16px; padding: 0; border: 0; }
  #dbf .dbf-side > :is(.dbf-notice, .dbf-save, .dbf-runbox) { grid-column: 1 / -1; }
  #dbf .dbf-play .dbf-notice { display: none; }
  #dbf .dbf-runbox.is-empty { display: none; }
  #dbf .dbf-colside { display: block; }
  #dbf .dbf-panel { padding: 9px 11px 11px; }
  #dbf .dbf-pt { font-size: 11px; letter-spacing: 0.12em; }
  #dbf .dbf-big { font-size: 40px; }
  #dbf .dbf-unit { font-size: 13.5px; }
  #dbf .dbf-small { font-size: 13.5px; }
  #dbf .dbf-clock { font-size: 30px; }
  #dbf .dbf-best { display: none; }
  #dbf .dbf-text { display: block; }
  #dbf .dbf-text p { font-size: 15px; text-align: left; }
  #dbf .dbf-text p + p { margin-top: 8px; }
  #dbf .dbf-headline { font-size: clamp(25px, 7.6vw, 32px); }
  #dbf .dbf-deck { font-size: 17px; margin-bottom: 12px; padding-bottom: 12px; }
  #dbf .dbf-runrow { margin: 8px 0; gap: 6px; }
  #dbf .dbf-runrow .dbf-sqs { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 5px; width: 100%; }
  #dbf .dbf-runrow .dbf-sq { width: auto; }
  #dbf .dbf-runlab { font-size: 11px; }
  #dbf .dbf-stem { margin-bottom: 14px; font-size: clamp(22px, 6.4vw, 28px); }
  #dbf .dbf-stem.is-long { font-size: 20px; }
  #dbf .dbf-stem.is-xlong { font-size: 17.5px; }
  #dbf .dbf-opts { gap: 9px; }
  #dbf .dbf-opt { min-height: 54px; gap: 11px; padding: 8px 11px; font-size: 16px; }
  #dbf .dbf-opt:is([aria-pressed="true"], .is-right, .is-wrong) { padding: 6.5px 9.5px; }
  #dbf .dbf-let { width: 34px; height: 34px; font-size: 19px; }
  #dbf .dbf-tag span { display: none; }
  #dbf .dbf-act { flex: none; gap: 8px 14px; padding: 10px 0 2px; }
  #dbf .dbf-act .dbf-cta { flex: 1 1 100%; min-height: 54px; box-shadow: 5px 5px 0 var(--d-green); }
  #dbf .dbf-play .dbf-act .dbf-cta { min-height: 52px; }
  #dbf .dbf-tip { font-size: 14px; }
  #dbf .dbf-flinks { flex-direction: row; flex-wrap: wrap; justify-content: space-between; gap: 0 14px; width: 100%; }
  #dbf .dbf-result .dbf-act .dbf-btn { flex: 1 1 0; min-height: 50px; padding: 0 12px; }
  #dbf .dbf-share { width: auto; flex: 1 1 0; justify-content: center; }
  #dbf .dbf-rhead { font-size: clamp(30px, 9.4vw, 40px); }
  #dbf .dbf-stat { padding: 9px 10px 8px; }
  #dbf .dbf-statv b { font-size: 34px; }
  #dbf .dbf-statv small { font-size: 16px; }
  #dbf .dbf-lab { font-size: 11px; letter-spacing: 0.1em; }
  #dbf .dbf-colside { margin-top: 18px; }
  #dbf .dbf-front .dbf-foot { display: none; }
  #dbf .dbf-share { display: contents; }
  #dbf .dbf-result a.dbf-wa { flex: 1 1 0; justify-content: center; min-height: 50px; padding: 0 10px; border: 1.5px solid var(--d-ink); font-size: 16px; font-weight: 800; text-align: center; text-decoration: none; }
  #dbf .dbf-result #dl-copy { flex: 1 1 100%; justify-content: center; min-height: 40px; }
  #dbf .dbf-foot { margin-top: 8px; padding-top: 7px; font-size: 10.5px; letter-spacing: 0.1em; }
}
@media (max-width: 400px) { #dbf .dbf-dateline { font-size: 10px; letter-spacing: 0.06em; } #dbf .dbf-mast-c { font-size: 17px; } }
@media (max-width: 719px) and (max-height: 760px) { .dbf-box #dbf .dbf-foot { display: none; } }
`;
