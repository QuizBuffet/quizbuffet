// Styles for the Roadmaps tab, injected once by renderRoadmapTab. Same look family as the
// "More from us" tab (promoTabCss.js), mirrored onto the LEFT edge so the two never overlap,
// and ending above the bottom search bar like it. Every colour is a theme token; --rf1/--rf2
// cap the accent's lightness (both at .5, measured 4.76:1 or better for the white label text
// in all 14 theme variants) so the label stays readable on pale accents.
export function roadmapTabCss() {
  return `
#roadmap-tab{--pw:min(296px,calc(100vw - 64px));position:fixed;top:56px;left:0;
  bottom:calc(76px - env(safe-area-inset-bottom) * -1);width:calc(var(--pw) + 60px);z-index:250;
  display:flex;align-items:center;justify-content:flex-start;overflow:hidden;pointer-events:none;
  font-family:Nunito,system-ui,sans-serif;
  --ra:var(--accent,#2e9b4a);--rf1:color-mix(in srgb,var(--ra) 66%,black);--rf2:color-mix(in srgb,var(--ra) 84%,black)}
@supports (color:oklch(from red l c h)){#roadmap-tab{
  --rf1:oklch(from color-mix(in srgb,var(--ra) 66%,black) min(l,.5) c h);
  --rf2:oklch(from color-mix(in srgb,var(--ra) 84%,black) min(l,.5) c h)}}
#roadmap-tab[hidden]{display:none}
.rmt-slide{display:flex;align-items:center;max-height:100%;pointer-events:auto;
  transform:translateX(calc(var(--pw) * -1));transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .3s ease}
.rmt-open .rmt-slide{transform:translateX(0)}
.rmt-label{flex:none;display:flex;align-items:center;gap:6px;writing-mode:vertical-rl;
  transform:rotate(180deg);margin:0;padding:14px 8px 12px;border-radius:12px 0 0 12px;cursor:pointer;
  font:800 13px/1 Nunito,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;
  background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0 1px,transparent 1px 9px),
    linear-gradient(180deg,var(--rf1),var(--rf2));
  background-color:var(--nav-bg,#333);
  border:1px solid color-mix(in srgb,var(--rf1) 80%,black);border-right:0;
  box-shadow:-4px -6px 16px -6px rgba(0,0,0,.4);transition:filter .15s ease}
.rmt-label:hover,.rmt-label:focus-visible{filter:brightness(.92)}
.rmt-label:focus-visible{outline:2px solid #fff;outline-offset:-4px}
.rmt-close:focus-visible,.rmt-link:focus-visible,.rmt-all:focus-visible{outline:2px solid var(--accent,#2e9b4a);outline-offset:2px}
.rmt-chev{transform:rotate(0deg);transition:transform .3s ease}
.rmt-open .rmt-chev{transform:rotate(180deg)}
.rmt-panel{box-sizing:border-box;width:var(--pw);max-height:calc(100vh - 140px);max-height:calc(100dvh - 140px);overflow:auto;overscroll-behavior:contain;padding:12px 12px 14px;
  background:var(--bg,#fff);color:var(--text,#333);border-radius:0 16px 16px 0;
  border:1px solid color-mix(in srgb,var(--text,#333) 16%,transparent);border-left:0;
  box-shadow:none;transition:box-shadow .3s ease}
.rmt-open .rmt-panel{box-shadow:10px 10px 30px -12px rgba(0,0,0,.35)}
.rmt-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.rmt-title{margin:0;font-size:16px;font-weight:800;line-height:1.2}
.rmt-close{flex:none;width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;
  border-radius:50%;background:var(--subtle,#f5f5f5);color:var(--text-mid,#555);cursor:pointer}
.rmt-close:hover{color:var(--text,#333)}
.rmt-note{margin:2px 0 8px;font-size:13px;line-height:1.4;color:var(--text-mid,#555)}
.rmt-list{list-style:none;margin:0;padding:0}
.rmt-link{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:6px;padding:8px 10px;
  border-radius:10px;background:var(--surface,#f9f9f9);border:1px solid var(--border-mid,#ccc);
  color:var(--text,#333);text-decoration:none;transition:border-color .15s ease,background-color .15s ease}
.rmt-link:hover,.rmt-link:focus-visible{border-color:var(--accent,#2e9b4a);background:var(--accent-soft,rgba(46,155,74,.1))}
#roadmap-tab .rmt-link:hover,#roadmap-tab .rmt-link:focus-visible,#roadmap-tab .rmt-all:hover,#roadmap-tab .rmt-all:focus-visible{text-shadow:none}
.rmt-name{font-size:14px;font-weight:700;line-height:1.25}
.rmt-count{flex:none;font-size:12px;color:var(--text-mid,#555)}
.rmt-all{display:inline-block;margin:10px 16px 0 0;font-size:14px;font-weight:700;color:var(--link,#06c);color:color-mix(in srgb,var(--link,#06c) 80%,var(--text,#333))}
@media (prefers-reduced-motion:no-preference){
  .rmt-item{opacity:0;transform:translateX(-10px);transition:opacity .25s ease,transform .25s ease}
  .rmt-open .rmt-item{opacity:1;transform:none;transition-delay:calc(.12s + var(--i,0) * .03s)}}
@media (prefers-reduced-motion:reduce){.rmt-slide,.rmt-chev,.rmt-panel{transition:none}}
@media print{#roadmap-tab{display:none}}
`;
}
