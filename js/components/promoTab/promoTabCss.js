// Styles for the side tab, injected once by renderPromoTab (no stylesheet or template change).
// #promo-tab is a fixed, clipped strip on the right edge that ends above the bottom search
// bar; only .promo-slide moves (translateX), so nothing is ever laid out off-canvas.
export function promoTabCss() {
  return `
#promo-tab{--pw:min(296px,calc(100vw - 64px));position:fixed;top:56px;right:0;
  bottom:calc(76px - env(safe-area-inset-bottom) * -1);width:calc(var(--pw) + 60px);z-index:250;
  display:flex;align-items:center;justify-content:flex-end;overflow:hidden;pointer-events:none;
  font-family:Nunito,system-ui,sans-serif}
#promo-tab[hidden]{display:none}
.promo-slide{display:flex;align-items:center;max-height:100%;pointer-events:auto;
  transform:translateX(var(--pw));transition:transform .42s cubic-bezier(.22,1,.36,1)}
.promo-open .promo-slide{transform:translateX(0)}
.promo-label{flex:none;display:flex;align-items:center;gap:6px;writing-mode:vertical-rl;
  transform:rotate(180deg);margin:0;padding:14px 8px 12px;border-radius:0 12px 12px 0;cursor:pointer;
  font:800 13px/1 Nunito,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;
  background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.14) 0 1px,transparent 1px 9px),
    linear-gradient(180deg,color-mix(in srgb,var(--accent,#2e9b4a) 66%,black),color-mix(in srgb,var(--accent,#2e9b4a) 84%,black));
  background-color:#1f6f35;
  border:1px solid color-mix(in srgb,var(--accent,#2e9b4a) 55%,black);border-left:0;
  box-shadow:4px -6px 16px -6px rgba(0,0,0,.4);transition:filter .15s ease}
.promo-label:hover,.promo-label:focus-visible{filter:brightness(1.12)}
.promo-label:focus-visible,.promo-close:focus-visible,.promo-card:focus-visible{outline:2px solid var(--accent,#2e9b4a);outline-offset:2px}
.promo-label:focus-visible{outline-color:#fff;outline-offset:-4px}
.promo-chev{transform:rotate(180deg);transition:transform .3s ease}
.promo-open .promo-chev{transform:rotate(0deg)}
.promo-panel{box-sizing:border-box;width:var(--pw);max-height:100%;overflow:auto;padding:12px 12px 14px;
  background:var(--bg,#fff);color:var(--text,#333);border-radius:16px 0 0 16px;
  border:1px solid color-mix(in srgb,var(--text,#333) 16%,transparent);border-right:0;
  box-shadow:-10px 10px 30px -12px rgba(0,0,0,.35)}
.promo-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.promo-title{margin:0;font-size:16px;font-weight:800;line-height:1.2}
.promo-close{flex:none;width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;
  border-radius:50%;background:var(--subtle,#f5f5f5);color:var(--text-mid,#555);cursor:pointer}
.promo-close:hover{color:var(--text,#333)}
.promo-note{margin:2px 0 0;font-size:13px;line-height:1.4;color:var(--text-muted,#737373)}
.promo-card{display:grid;grid-template-columns:38px 1fr;gap:10px;margin-top:10px;padding:10px;
  border-radius:12px;background:var(--surface,#f9f9f9);border:1px solid var(--border-mid,#ccc);
  color:var(--text,#333);text-decoration:none;transition:border-color .15s ease,background-color .15s ease}
.promo-card:hover,.promo-card:focus-visible{border-color:var(--accent,#2e9b4a);background:var(--accent-soft,rgba(46,155,74,.1))}
.promo-mark{width:38px;height:38px;display:grid;place-items:center;border-radius:10px;color:#fff;
  font-size:18px;font-weight:800;background:#1f6f35;
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent,#2e9b4a) 84%,black),color-mix(in srgb,var(--accent,#2e9b4a) 62%,black))}
.promo-text{display:block;min-width:0}
.promo-text>span{display:block}
.promo-name{font-size:15px;font-weight:800;line-height:1.2}
.promo-desc{margin-top:3px;font-size:13px;line-height:1.4;color:var(--text-mid,#555)}
.promo-meta{margin-top:4px;font-size:12px;line-height:1.3;color:var(--text-muted,#737373)}
.promo-host{margin-top:6px;font-size:13px;font-weight:700;color:var(--link,#06c)}
.promo-out{vertical-align:-1px}
.promo-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.promo-slide,.promo-chev{transition:none}}
@media print{#promo-tab{display:none}}
`;
}
