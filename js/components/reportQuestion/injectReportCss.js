// Styles for "Report this question", injected once (no stylesheet change). Theme tokens only:
// --text and --text-mid on the page background, borders --border-mid, hover wash --subtle with
// --text on it (--text-mid on --subtle is 4.21:1 in terminal light). Tap targets 44px.
// #explanation .rq and the ID-free .rq share one rule set; neon's white a:hover glow does not
// apply (buttons, not links).
export function injectReportCss() {
  if (document.getElementById('rq-css')) return;
  const style = document.createElement('style');
  style.id = 'rq-css';
  style.textContent = `
.rq{margin-top:10px;text-align:right;font-size:15px}
.rq button{font:inherit;cursor:pointer;min-height:44px;border-radius:8px;background:transparent}
.rq-toggle{border:1px solid transparent;color:var(--text-mid);padding:8px 10px;text-decoration:underline;text-underline-offset:3px}
.rq-toggle:hover,.rq-toggle[aria-expanded="true"]{color:var(--text)}
.rq-panel{text-align:left;margin-top:6px;padding:12px;border:1px solid var(--border-mid);border-radius:10px;background:var(--bg)}
.rq-pick{margin:0 0 8px;font-weight:700;color:var(--text)}
.rq-reasons{display:flex;flex-wrap:wrap;gap:8px}
.rq-reason,.rq-cancel{padding:8px 14px;border:1px solid var(--border-mid);color:var(--text)}
.rq-cancel{border-style:dashed}
.rq-reason:hover,.rq-cancel:hover{background:var(--subtle);color:var(--text)}
.rq button:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.rq-note{margin:8px 0 0;font-size:14px;color:var(--text-mid)}
.rq-done{margin:0;padding:10px 0;color:var(--text-mid);font-weight:600}
.rq-done:focus{outline:none}
.dl-review-item .rq{margin-top:4px}`;
  document.head.appendChild(style);
}
