// The Daily Buffet, part 2: the page grid shared by every screen (main column, a ruled side
// column, the act row under the main column), the run squares row, and the question page: the
// column line, the stem as a headline, the A to D boxes (2x2 from 1000px), the pick, the marked
// answers with icon and words, the verdict and why, and Save this question. Framed, the main and
// side columns scroll on their own; the frame and the page never do.
import { SERIF, SANS } from './dbfFrameCss.js';

export const DBF_PLAY_CSS = `
#dbf .dbf-grid { display: grid; grid-template-columns: minmax(0, 1fr) 284px; grid-template-rows: minmax(0, 1fr) auto; grid-template-areas: "main side" "act side"; column-gap: 26px; margin-top: 4px; }
.dbf-box #dbf .dbf-grid { flex: 1 1 auto; min-height: 0; }
#dbf .dbf-flow { display: contents; }
#dbf .dbf-main { grid-area: main; min-width: 0; }
#dbf .dbf-side { grid-area: side; display: flex; flex-direction: column; gap: 12px; min-width: 0; padding-left: 24px; border-left: 1px solid var(--d-ink); }
.dbf-box #dbf :is(.dbf-main, .dbf-side) { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.dbf-box #dbf .dbf-main { padding-right: 4px; }
#dbf .dbf-act { grid-area: act; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding: 14px 6px 6px 0; }
#dbf .dbf-runrow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin: 9px 0 10px; }
#dbf .dbf-runlab { font: 800 12px/1.3 ${SANS}; letter-spacing: 0.13em; text-transform: uppercase; color: var(--d-ink); }

#dbf .dbf-colhead { display: flex; justify-content: space-between; gap: 14px; margin: 2px 0 10px; font: 800 12px/1.4 ${SANS}; letter-spacing: 0.13em; text-transform: uppercase; color: var(--d-ink); }
#dbf .dbf-colmeta { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#dbf .dbf-stem { margin: 0 0 18px; font: 600 clamp(26px, 3.2vw, 44px)/1.15 ${SERIF}; color: var(--d-ink); overflow-wrap: anywhere; }
#dbf .dbf-stem.is-long { font-size: clamp(22px, 2.5vw, 33px); line-height: 1.2; }
#dbf .dbf-stem.is-xlong { font-size: clamp(19px, 1.9vw, 25px); line-height: 1.3; }
#dbf .dbf-code { margin: 0 0 14px; padding: 10px 12px; overflow-x: auto; background: var(--d-paper2); color: var(--d-ink); font: 14px/1.5 ui-monospace, Menlo, Consolas, monospace; white-space: pre; }
#dbf .dbf-opts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
@media (min-width: 1000px) { #dbf .dbf-opts { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
#dbf .dbf-opt { display: flex; align-items: center; gap: 14px; min-height: 66px; box-sizing: border-box; padding: 11px 15px; border: 1.5px solid var(--d-ink); border-radius: 0; background: transparent; color: var(--d-ink); font: 700 17px/1.35 ${SANS}; text-align: left; cursor: pointer; }
#dbf .dbf-opt:hover:not(:disabled) { background: rgba(27, 26, 23, 0.06); }
#dbf .dbf-opt:disabled { cursor: default; color: var(--d-ink); }
#dbf .dbf-let { flex: none; display: grid; place-items: center; width: 40px; height: 40px; box-sizing: border-box; border: 1.5px solid var(--d-ink); font: 600 22px/1 ${SERIF}; color: var(--d-ink); }
#dbf .dbf-otext { flex: 1; min-width: 0; overflow-wrap: anywhere; }
#dbf .dbf-otext .dbf-code { margin: 8px 0 0; font-weight: 400; }
#dbf .dbf-opt[aria-pressed="true"] { border-width: 3px; padding: 9.5px 13.5px; background: var(--d-paper2); }
#dbf .dbf-opt[aria-pressed="true"] .dbf-let { background: var(--d-ink); color: var(--d-paper); }
#dbf .dbf-opt.is-right { border: 3px solid var(--d-ok); padding: 9.5px 13.5px; background: var(--d-okbg); }
#dbf .dbf-opt.is-right .dbf-let { background: var(--d-ok); border-color: var(--d-ok); color: #fff; }
#dbf .dbf-opt.is-wrong { border: 3px solid var(--d-bad); padding: 9.5px 13.5px; background: var(--d-badbg); }
#dbf .dbf-opt.is-wrong .dbf-let { background: var(--d-bad); border-color: var(--d-bad); color: #fff; }
#dbf .dbf-tag { flex: none; display: inline-flex; align-items: center; gap: 5px; max-width: 40%; font: 800 12px/1.2 ${SANS}; letter-spacing: 0.08em; text-transform: uppercase; }
#dbf .is-right .dbf-tag { color: var(--d-ok); }
#dbf .is-wrong .dbf-tag { color: var(--d-bad); }
#dbf .dbf-tip { font: 400 15px/1.45 ${SANS}; color: var(--d-mid); }
#dbf .dbf-tipk { display: none; }
@media (hover: hover) and (pointer: fine) { #dbf .dbf-tipk { display: inline; } }

#dbf .dbf-after { margin-top: 18px; padding-top: 14px; border-top: 1.5px solid var(--d-ink); }
#dbf .dbf-verdict { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; font: 600 25px/1.25 ${SERIF}; }
#dbf .dbf-verdict svg { flex: none; width: 22px; height: 22px; }
#dbf .dbf-verdict.is-r { color: var(--d-ok); }
#dbf .dbf-verdict.is-m { color: var(--d-bad); }
#dbf .dbf-why { margin: 6px 0 10px; font: 400 16px/1.6 ${SANS}; color: var(--d-ink); }
#dbf .dbf-why b { font-weight: 700; }
#dbf .dbf-others > summary { display: flex; align-items: center; gap: 10px; width: fit-content; min-height: 44px; font: 700 15.5px/1.3 ${SANS}; color: var(--d-ink); cursor: pointer; list-style: none; }
#dbf .dbf-others > summary::-webkit-details-marker { display: none; }
#dbf .dbf-others > summary::after { content: ''; width: 7px; height: 7px; margin-top: -4px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg); }
#dbf .dbf-others[open] > summary::after { margin-top: 3px; transform: rotate(-135deg); }
#dbf .dbf-after .rq { margin-top: 4px; }
#dbf .dbf-led { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; border-bottom: 1px dotted var(--d-ink); font: 400 16px/1.4 ${SANS}; color: var(--d-ink); }
#dbf .dbf-led:last-child { border-bottom: 0; }
#dbf .dbf-led b { font-weight: 800; }
#dbf .dbf-notice { flex: 1 0 auto; }
@media (min-width: 720px) and (max-height: 820px) { .dbf-box #dbf .dbf-play .dbf-notice { display: none; } }
#dbf .dbf-save { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 48px; padding: 6px 12px; border: 1.5px solid var(--d-ink); border-radius: 0; background: transparent; color: var(--d-ink); font: 800 15px/1.25 ${SANS}; cursor: pointer; }
#dbf .dbf-save:hover { background: rgba(27, 26, 23, 0.07); }
#dbf .dbf-save svg { flex: none; width: 18px; height: 18px; }
#dbf .dbf-save[aria-pressed="true"] { background: var(--d-ink); color: var(--d-paper); }
`;
