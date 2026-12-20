// Styles for the star toggle and the "My starred" row, injected once. Theme tokens only: --text
// and --text-mid on the page background, --border-mid borders, --subtle washes with --text on
// them (--text-mid on --subtle is 4.21:1 in terminal light). Tap targets 44px. Neon's white
// a:hover glow is reset on the row's links.
export function injectStarCss() {
  if (document.getElementById('star-css')) return;
  const style = document.createElement('style');
  style.id = 'star-css';
  style.textContent = `
.star-btn{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 8px;border:1px solid var(--border-mid);border-radius:8px;background:transparent;color:var(--text-mid);cursor:pointer;flex-shrink:0}
.star-btn:hover{color:var(--text);background:var(--subtle)}
.star-btn[aria-pressed="true"]{color:var(--text);background:var(--subtle);border-color:var(--text)}
.star-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}
#starred-entry{margin:12px 0}
.qb-star{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--border-mid);border-radius:10px;color:var(--text)}
.qb-star-lead{display:inline-flex;align-items:center;gap:6px;font-weight:700;margin-right:auto;color:var(--text)}
#starred-entry a.qb-star-go{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--border-mid);border-radius:8px;color:var(--text);text-decoration:none;text-shadow:none}
#starred-entry a.qb-star-go:hover{background:var(--subtle);color:var(--text)!important;text-shadow:none}
#starred-entry a.qb-star-go:focus-visible{outline:2px solid var(--text);outline-offset:2px}
#starred{margin:24px 0}
.qb-sp-note{margin:4px 0 12px;color:var(--text-mid)}
#starred a.qb-sp-all{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border-radius:10px;background:var(--text);color:var(--bg);font-weight:800;text-decoration:none;text-shadow:none}
#starred a.qb-sp-all:hover{background:var(--text);color:var(--bg)!important;filter:brightness(1.15);text-shadow:none}
.qb-sp-stars{list-style:none;margin:14px 0 0;padding:0}
.qb-sp-star{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:8px 12px;margin-top:8px;border:1px solid var(--border-mid);border-radius:10px}
#starred a.qb-sp-star-name{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:var(--text);text-shadow:none}
.qb-sp-star-count{color:var(--text-mid);margin-right:auto}
.qb-sp-star-go{display:flex;flex-wrap:wrap;gap:8px}
#starred a.qb-sp-star-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--border-mid);border-radius:8px;color:var(--text);text-decoration:none;text-shadow:none}
#starred a.qb-sp-star-btn:hover,#starred a.qb-sp-star-name:hover{background:var(--subtle);color:var(--text)!important;text-shadow:none}
#starred a:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.sc-star-row a.sc-mode{display:inline-flex;align-items:center;gap:6px}
@media (max-width:760px){#starred-entry{padding-inline:18px}}`;
  document.head.appendChild(style);
}
