// Styles for the class quiz screens (prefix cls-), injected once. Theme tokens only: --text on
// --bg for everything people must read, --text-mid only on --bg (never on --subtle), the main
// button --bg on --text, borders --border-mid. The review list reuses the Daily Challenge styles.
const CSS = `
.cls-intro, .cls-result { padding: 4px 0 8px; color: var(--text); }
.cls-h { font-size: clamp(20px, 5vw, 26px); line-height: 1.25; margin: 4px 0 10px; color: var(--text); overflow-wrap: anywhere; }
.cls-h2 { font-size: 18px; margin: 18px 0 6px; color: var(--text); }
.cls-line { margin: 6px 0; color: var(--text); line-height: 1.45; }
.cls-strong { font-weight: 700; }
.cls-note { margin: 10px 0; color: var(--text-mid); font-size: 14px; line-height: 1.45; }
.cls-form { margin: 14px 0 6px; }
.cls-label { display: block; font-weight: 700; margin: 0 0 6px; color: var(--text); }
.cls-input { display: block; width: 100%; max-width: 360px; box-sizing: border-box; min-height: 44px; padding: 8px 12px; border: 1px solid var(--border-mid); border-radius: 10px; background: var(--bg); color: var(--text); font: inherit; font-size: 17px; }
.cls-input:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
.cls-err { min-height: 1.2em; margin: 6px 0; color: var(--text); font-weight: 700; }
.cls-score { font-size: clamp(22px, 6vw, 30px); font-weight: 700; margin: 6px 0; color: var(--text); overflow-wrap: anywhere; }
.cls-code { margin: 8px 0; padding: 10px 12px; border: 1px dashed var(--border-mid); border-radius: 10px; background: var(--bg); color: var(--text); font: 600 15px/1.5 ui-monospace, Menlo, Consolas, monospace; word-break: break-all; user-select: all; }
.cls-share { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 4px; }
.cls-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 8px 16px; border: 1px solid var(--text); border-radius: 999px; background: var(--bg); color: var(--text); font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }
.cls-btn-main { background: var(--text); color: var(--bg); }
.cls-btn:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
#app .cls-result a.cls-btn:hover { text-shadow: none; color: var(--text) !important; }
.cls-text { display: block; width: 100%; box-sizing: border-box; margin-top: 6px; font: 14px/1.4 ui-monospace, Menlo, Consolas, monospace; background: var(--bg); color: var(--text); border: 1px solid var(--border-mid); }
.cls-links { margin: 10px 0 0; padding-left: 1.2em; }
.cls-links a { color: var(--text); text-decoration: underline; }
.cls-status-note { color: var(--text); font-weight: 600; }
`;

export function classCss() {
  if (document.getElementById('cls-css')) return;
  const style = document.createElement('style');
  style.id = 'cls-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
