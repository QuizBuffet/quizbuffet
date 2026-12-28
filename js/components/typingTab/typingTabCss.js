// Styles for the Typing tab, injected once by renderTypingTab. Same family as the "More from us"
// tab it sits under on the right edge: a fixed, clipped strip, only .typt-slide moves. Colours
// are theme tokens only: the label is the gold (butter) fill with its own "on" colour, the Other Side accent, the drawer --bg
// and --text. With both tabs shown (html.typt-on, set by placeRightStack) each label (not its drawer, which
// stays centred so it is never cut off) is moved up or down by --promo-dy / --typt-dy, and both take pointer events only on the label and the
// panel, so the empty part of one slide never covers the other tab's label.
export function typingTabCss() {
  return `
#typing-tab{--tw:min(296px,calc(100vw - 64px));position:fixed;top:56px;right:0;
  bottom:calc(76px - env(safe-area-inset-bottom) * -1);width:calc(var(--tw) + 60px);z-index:249;
  display:flex;align-items:center;justify-content:flex-end;overflow:hidden;pointer-events:none;
  font-family:Nunito,system-ui,sans-serif}
#typing-tab.typt-open{z-index:251}
#typing-tab[hidden]{display:none}
.typt-slide{display:flex;align-items:center;max-height:100%;pointer-events:none;
  transform:translateX(var(--tw));transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .3s ease}
.typt-open .typt-slide{transform:translateX(0)}
.typt-label,.typt-panel{pointer-events:auto}
html.typt-on .promo-slide{pointer-events:none}
html.typt-on .promo-label,html.typt-on .promo-panel{pointer-events:auto}
html.typt-on .promo-label{transform:translateY(var(--promo-dy,0px)) rotate(180deg)}
.typt-label{position:relative;flex:none;display:flex;align-items:center;gap:6px;writing-mode:vertical-rl;
  transform:translateY(var(--typt-dy,0px)) rotate(180deg);margin:0;padding:14px 8px 12px;border-radius:0 12px 12px 0;cursor:pointer;
  font:800 13px/1 Nunito,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;
  color:var(--c-butter-on,#14213f);background:var(--c-butter-fill,#f1dc72);
  border:1px solid color-mix(in srgb,var(--c-butter-fill,#f1dc72) 80%,black);border-left:0;
  box-shadow:4px -6px 16px -6px rgba(0,0,0,.4);transition:filter .15s ease}
.typt-label::after{content:"";position:absolute;top:0;bottom:0;left:0;right:-13px}
.typt-label:hover,.typt-label:focus-visible{filter:brightness(.92)}
.typt-label:focus-visible{outline:2px solid var(--c-butter-on,#14213f);outline-offset:-4px}
.typt-close:focus-visible,.typt-link:focus-visible{outline:2px solid var(--text,#333);outline-offset:2px}
.typt-chev{transform:rotate(180deg);transition:transform .3s ease}
.typt-open .typt-chev{transform:rotate(0deg)}
.typt-panel{box-sizing:border-box;width:var(--tw);max-height:100%;overflow:auto;padding:12px 12px 14px;
  background:var(--bg,#fff);color:var(--text,#333);border-radius:16px 0 0 16px;
  border:1px solid color-mix(in srgb,var(--text,#333) 16%,transparent);border-right:0;
  box-shadow:none;transition:box-shadow .3s ease}
.typt-open .typt-panel{box-shadow:-10px 10px 30px -12px rgba(0,0,0,.35)}
.typt-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.typt-title{margin:0;font-size:16px;font-weight:800;line-height:1.2}
.typt-close{flex:none;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;
  border-radius:50%;background:var(--subtle,#f5f5f5);color:var(--text,#333);cursor:pointer}
.typt-note,.typt-streak{margin:2px 0 0;font-size:14px;line-height:1.4;color:var(--text,#333)}
.typt-streak{margin-top:8px;font-weight:800}
.typt-link{display:flex;align-items:center;justify-content:space-between;gap:10px;box-sizing:border-box;
  min-height:48px;margin-top:10px;padding:8px 14px;border-radius:12px;background:var(--surface,#f9f9f9);
  border:1px solid var(--border-mid,#ccc);color:var(--text,#333);font-size:15px;font-weight:800;
  line-height:1.25;text-decoration:none}
.typt-link:first-of-type{background:var(--text,#333);border-color:var(--text,#333);color:var(--bg,#fff)}
.typt-link:not(:first-of-type):hover{background:var(--subtle,#f5f5f5)}
#typing-tab .typt-link:hover{text-shadow:none}
#typing-tab .typt-link:not(:first-of-type):hover{color:var(--text,#333) !important}
#typing-tab .typt-link:first-of-type:hover{color:var(--bg,#fff) !important}
@media (prefers-reduced-motion:reduce){.typt-slide,.typt-chev,.typt-panel{transition:none}}
@media print{#typing-tab{display:none}}
`;
}
