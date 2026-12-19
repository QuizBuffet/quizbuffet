// Styles for "Ask a friend", injected once (no stylesheet change). Theme tokens only: --text on
// --bg with an --border-mid outline, hover wash --subtle with --text on it. Tap targets 44px.
// Neon gives every a:hover a white glow, so #explanation/.af links reset it here.
export function injectAskFriendCss() {
  if (document.getElementById('af-css')) return;
  const style = document.createElement('style');
  style.id = 'af-css';
  style.textContent = `
.af{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;font-size:15px}
.af a,.af button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border:1px solid var(--border-mid);border-radius:999px;background:var(--bg);color:var(--text);font:inherit;font-weight:600;text-decoration:none;cursor:pointer}
.af button{font-weight:400}
.af a:hover,.af button:hover{background:var(--subtle);color:var(--text) !important;text-shadow:none !important}
.af a:focus-visible,.af button:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.af-icon{flex:none}
#explanation .af + .rq{margin-top:0}`;
  document.head.appendChild(style);
}
