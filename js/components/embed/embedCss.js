// Styles for "Embed this quiz" on cert pages, injected once (pattern of js/offline/offlineCss.js).
// Theme tokens only: --text on --bg, --text-mid for notes, --border-mid lines.
export const EMBED_CSS = `
#cert-embed{margin:8px 0 16px}
.emb{border:1px solid var(--border-mid);border-radius:12px;padding:0 14px;color:var(--text)}
.emb summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--text)}
.emb summary:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.emb-body{padding:0 0 12px}
.emb-body p{margin:6px 0 10px}
.emb-opts{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 10px}
.emb-opts label{display:flex;align-items:center;gap:6px;color:var(--text)}
.emb-opts select{font:inherit;min-height:40px;padding:4px 8px;border:1px solid var(--border-mid);border-radius:8px;background:var(--bg);color:var(--text)}
.emb-code-label{display:block;font-weight:600;margin:0 0 4px;color:var(--text)}
.emb-code{display:block;width:100%;box-sizing:border-box;font:.82rem/1.45 ui-monospace,Menlo,Consolas,monospace;padding:8px;border:1px solid var(--border-mid);border-radius:8px;background:var(--bg);color:var(--text);resize:vertical}
.emb-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:8px 0 0}
.emb-row a{color:var(--text);font-weight:600;text-decoration:underline}
#cert-embed a:hover{text-shadow:none}
.emb-btn{font:inherit;font-weight:700;min-height:44px;padding:6px 16px;border:0;border-radius:999px;background:var(--text);color:var(--bg);cursor:pointer}
.emb-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.emb-note{color:var(--text-mid);font-size:.92rem}
.emb-teach{margin:10px 0 0}
.emb-teach a{display:inline-flex;align-items:center;min-height:44px;color:var(--text);font-weight:600;text-decoration:underline}
`;
