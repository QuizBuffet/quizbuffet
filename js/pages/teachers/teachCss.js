// Styles for the /teachers/ builder and results (prefix tch-), injected once. Theme tokens only,
// scoped under #seo-static because that block sets link colours with ID weight: --text on --bg,
// --text-mid only on --bg, the main button --bg on --text, borders --border-mid. Neon's white
// hover glow is reset on button-style links.
const CSS = `
#seo-static .tch-builder { margin: 8px 0 18px; color: var(--text); }
#seo-static .tch-step { font-size: 1.1rem; margin: 18px 0 8px; color: var(--text); }
#seo-static .tch-h4 { font-size: 1rem; margin: 14px 0 6px; color: var(--text); }
#seo-static .tch-row { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: flex-start; margin: 8px 0; }
#seo-static .tch-row-end { align-items: flex-end; }
#seo-static .tch-field { display: flex; flex-direction: column; gap: 4px; font-weight: 600; color: var(--text); margin: 4px 0; }
#seo-static .tch-input { font: inherit; font-weight: 400; min-height: 44px; box-sizing: border-box; padding: 6px 10px; border: 1px solid var(--border-mid); border-radius: 8px; background: var(--bg); color: var(--text); max-width: 100%; }
#seo-static #tch-title, #seo-static .tch-url, #seo-static .tch-paste { width: 100%; }
#seo-static #tch-test { max-width: min(100%, 420px); }
#seo-static .tch-num { width: 6em; }
#seo-static .tch-paste { font: 14px/1.45 ui-monospace, Menlo, Consolas, monospace; resize: vertical; }
#seo-static .tch-input:focus-visible, #seo-static .tch-btn:focus-visible, #seo-static .tch-q input:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
#seo-static .tch-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 6px 16px; border: 1px solid var(--text); border-radius: 999px; background: var(--bg); color: var(--text); font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }
#seo-static .tch-btn[hidden] { display: none; }
#seo-static .tch-main, #seo-static a.tch-main { background: var(--text); color: var(--bg); }
#seo-static a.tch-btn { color: var(--text); }
#seo-static a.tch-btn:hover { text-shadow: none; color: var(--text) !important; }
#seo-static .tch-note { color: var(--text-mid); font-size: .95rem; }
#seo-static .tch-err { min-height: 1.2em; font-weight: 700; color: var(--text); }
#seo-static .tch-list { list-style: none; margin: 6px 0; padding: 0; max-height: 460px; overflow-y: auto; border: 1px solid var(--border-mid); border-radius: 10px; }
#seo-static .tch-list li { border-bottom: 1px solid var(--border-mid); }
#seo-static .tch-list li:last-child { border-bottom: 0; }
#seo-static .tch-q { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; cursor: pointer; color: var(--text); line-height: 1.4; }
#seo-static .tch-q input { width: 22px; height: 22px; flex: none; margin: 1px 0 0; accent-color: var(--text); }
#seo-static .tch-meta { font-weight: 700; color: var(--text); }
#seo-static .tch-picked { margin: 6px 0 8px 1.4rem; padding: 0; }
#seo-static .tch-picked li { margin: 4px 0; line-height: 1.4; }
#seo-static .tch-x { font: inherit; font-size: .9rem; min-height: 32px; margin-left: 6px; padding: 2px 10px; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); cursor: pointer; }
#seo-static .tch-out { margin: 14px 0; padding: 4px 14px 10px; border: 1px solid var(--border-mid); border-radius: 12px; }
#seo-static .tch-qr { margin: 10px 0; line-height: 0; }
#seo-static .tch-qr svg { max-width: 100%; height: auto; }
#seo-static .tch-saved { list-style: none; margin: 6px 0; padding: 0; }
#seo-static .tch-saved li { display: flex; flex-direction: column; gap: 2px; padding: 8px 0; border-bottom: 1px solid var(--border-mid); }
#seo-static .tch-saved-name { font-weight: 700; color: var(--text); }
#seo-static .tch-table-wrap { overflow-x: auto; }
#seo-static .tch-table { border-collapse: collapse; min-width: 320px; color: var(--text); }
#seo-static .tch-table th, #seo-static .tch-table td { text-align: left; padding: 6px 12px 6px 0; border-bottom: 1px solid var(--border-mid); }
#seo-static .tch-missed { margin: 4px 0 8px 1.4rem; padding: 0; }
#seo-static .tch-quiz { margin: 16px 0; }
`;

export function teachCss() {
  if (document.getElementById('tch-css')) return;
  const style = document.createElement('style');
  style.id = 'tch-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
