// Styles for the Saved tab (saved courses and My starred), injected once by renderSavedTab. Same look family as the
// Roadmaps tab (roadmapTabCss.js) on the same LEFT edge; placeSideStack.js moves the two labels
// apart (--rmt-dy up, --svt-dy down) so they sit one under the other with a small gap and never
// overlap, both inside the strip that ends 76px above the bottom search bar. z-index 249 keeps it
// under an open Roadmaps drawer; open, it goes to 251. Both slides take pointer events only on
// the label and the panel: a slide's empty height beside its label would otherwise cover the
// other tab's label. Every colour is a theme token; --sf1/--sf2 cap the accent's lightness at .5
// (a little under the Roadmaps label's .52, so the white text stays 4.5:1 or better even on the
// 10% white stripes: lowest 4.76:1, classic dark, measured in all 14 theme variants). Targets are
// 44px: the label's ::after widens its 31px look to a 44px hit area (the label is rotated 180deg,
// so its left is the screen's right). The opacity transition serves the side-tab idle fade.
export function savedTabCss() {
  return `
#saved-tab{--pw:min(296px,calc(100vw - 64px));position:fixed;top:56px;left:0;
  bottom:calc(76px - env(safe-area-inset-bottom) * -1);width:calc(var(--pw) + 60px);z-index:249;
  display:flex;align-items:center;justify-content:flex-start;overflow:hidden;pointer-events:none;
  font-family:Nunito,system-ui,sans-serif;
  --sa:var(--accent,#2e9b4a);--sf1:color-mix(in srgb,var(--sa) 66%,black);--sf2:color-mix(in srgb,var(--sa) 84%,black)}
@supports (color:oklch(from red l c h)){#saved-tab{
  --sf1:oklch(from color-mix(in srgb,var(--sa) 66%,black) min(l,.5) c h);
  --sf2:oklch(from color-mix(in srgb,var(--sa) 84%,black) min(l,.5) c h)}}
#saved-tab.svt-open{z-index:251}
#saved-tab[hidden]{display:none}
html.svt-on #roadmap-tab .rmt-slide{translate:0 var(--rmt-dy,0px);pointer-events:none}
html.svt-on #roadmap-tab .rmt-label,html.svt-on #roadmap-tab .rmt-panel{pointer-events:auto}
html.svt-on #roadmap-tab .rmt-panel{max-height:max(120px,calc(100dvh - 140px + 2 * var(--rmt-dy,0px)))}
.svt-slide{display:flex;align-items:center;max-height:100%;pointer-events:none;translate:0 var(--svt-dy,0px);
  transform:translateX(calc(var(--pw) * -1));transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .3s ease}
.svt-open .svt-slide{transform:translateX(0)}
.svt-label,.svt-panel{pointer-events:auto}
.svt-label{flex:none;display:flex;align-items:center;gap:6px;writing-mode:vertical-rl;
  transform:rotate(180deg);margin:0;position:relative;padding:14px 8px 12px;border-radius:12px 0 0 12px;cursor:pointer;
  font:800 13px/1 Nunito,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;
  background-image:repeating-linear-gradient(-45deg,rgba(255,255,255,.1) 0 1px,transparent 1px 9px),
    linear-gradient(180deg,var(--sf1),var(--sf2));
  background-color:var(--nav-bg,#333);
  border:1px solid color-mix(in srgb,var(--sf1) 80%,black);border-right:0;
  box-shadow:-4px -6px 16px -6px rgba(0,0,0,.4);transition:filter .15s ease}
.svt-label::after{content:'';position:absolute;top:0;bottom:0;left:-13px;right:0}
.svt-label:hover,.svt-label:focus-visible{filter:brightness(.92)}
.svt-label:focus-visible{outline:2px solid #fff;outline-offset:-4px}
.svt-close:focus-visible,.svt-link:focus-visible,.svt-all:focus-visible{outline:2px solid var(--accent,#2e9b4a);outline-offset:2px}
.svt-chev{transform:rotate(0deg);transition:transform .3s ease}
.svt-open .svt-chev{transform:rotate(180deg)}
.svt-panel{box-sizing:border-box;width:var(--pw);overflow:auto;overscroll-behavior:contain;padding:12px 12px 14px;
  max-height:max(120px,calc(100vh - 140px - 2 * var(--svt-dy,0px)));max-height:max(120px,calc(100dvh - 140px - 2 * var(--svt-dy,0px)));
  background:var(--bg,#fff);color:var(--text,#333);border-radius:0 16px 16px 0;
  border:1px solid color-mix(in srgb,var(--text,#333) 16%,transparent);border-left:0;
  box-shadow:none;transition:box-shadow .3s ease}
.svt-open .svt-panel{box-shadow:10px 10px 30px -12px rgba(0,0,0,.35)}
.svt-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.svt-title{margin:0;font-size:16px;font-weight:800;line-height:1.2}
.svt-close{flex:none;width:44px;height:44px;margin:-6px -6px -6px 0;display:grid;place-items:center;padding:0;border:0;
  border-radius:50%;background:var(--subtle,#f5f5f5);color:var(--text,#333);cursor:pointer}
.svt-note{margin:2px 0 8px;font-size:13px;line-height:1.4;color:var(--text-mid,#555)}
.svt-list{list-style:none;margin:0;padding:0}
.svt-link{display:flex;flex-direction:column;justify-content:center;gap:2px;min-height:44px;box-sizing:border-box;margin-top:6px;padding:8px 10px;
  border-radius:10px;background:var(--surface,#f9f9f9);border:1px solid var(--border-mid,#ccc);
  color:var(--text,#333);text-decoration:none;transition:border-color .15s ease,background-color .15s ease}
.svt-link:hover,.svt-link:focus-visible{border-color:var(--accent,#2e9b4a);background:var(--accent-soft,rgba(46,155,74,.1))}
#saved-tab .svt-link:hover,#saved-tab .svt-link:focus-visible,#saved-tab .svt-all:hover,#saved-tab .svt-all:focus-visible{text-shadow:none}
.svt-name{font-size:14px;font-weight:700;line-height:1.25}
.svt-size{font-size:12px;color:var(--text-mid,#555)}
.svt-all{display:inline-flex;align-items:center;min-height:44px;margin-top:4px;font-size:14px;font-weight:700;color:var(--link,#06c);color:color-mix(in srgb,var(--link,#06c) 80%,var(--text,#333))}
.svt-sub{margin-top:16px}
.svt-stars{list-style:none;margin:0;padding:0}
.svt-star{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;margin-top:6px;padding:4px 10px 8px;border-radius:10px;
  background:var(--surface,#f9f9f9);border:1px solid var(--border-mid,#ccc)}
#saved-tab a.svt-star-name{flex:1 1 100%;display:flex;align-items:center;min-height:44px;font-size:14px;font-weight:700;line-height:1.25;color:var(--text,#333);text-decoration:none;text-shadow:none}
.svt-star-count{font-size:12px;color:var(--text-mid,#555);margin-right:auto}
.svt-star-go{display:flex;gap:6px}
#saved-tab a.svt-star-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;border-radius:8px;font-size:13px;font-weight:700;
  background:var(--bg,#fff);border:1px solid var(--border-mid,#ccc);color:var(--text,#333);text-decoration:none;text-shadow:none}
#saved-tab a.svt-star-btn:hover,#saved-tab a.svt-star-name:hover{color:var(--text,#333)!important;text-shadow:none}
#saved-tab a.svt-star-btn:hover{background:var(--subtle,#f5f5f5)}
#saved-tab a.svt-star-name:hover{text-decoration:underline}
.svt-star-name:focus-visible,.svt-star-btn:focus-visible{outline:2px solid var(--accent,#2e9b4a);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.svt-slide,.svt-chev,.svt-panel{transition:none}}
@media print{#saved-tab{display:none}}
`;
}
