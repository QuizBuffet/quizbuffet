// Styles for the progress map, injected once (no stylesheet change). Every colour comes from the
// theme tokens: status colours are a fixed hue mixed 35% toward --text, so they darken on light
// themes and lighten on dark ones (state words and bar measured in all 14 variants). The bar
// grows in once, only with prefers-reduced-motion: no-preference. Neon's white a:hover glow is
// reset on the tiles and the drill button.
export function progressMapCss() {
  return `
.pm{--pm-c:var(--text-mid);margin:0 0 clamp(20px,3vw,28px);padding:clamp(14px,3vw,20px);
  border:1px solid var(--border-mid);border-radius:14px;background:var(--surface);color:var(--text)}
.pm-strong{--pm-c:color-mix(in srgb,#17853b 65%,var(--text))}
.pm-shaky{--pm-c:color-mix(in srgb,#a86f00 65%,var(--text))}
.pm-weak{--pm-c:color-mix(in srgb,#c42525 65%,var(--text))}
.pm-early,.pm-untried{--pm-c:var(--text-mid)}
.pm-h{margin:0 0 2px;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--text)}
.pm-cert{font-size:16px;letter-spacing:0;text-transform:none}
.pm-cert a{color:var(--text);text-decoration:underline;text-underline-offset:3px}
.pm-meter{margin:0}
.pm-big{margin:0 0 8px;font-size:clamp(28px,7vw,38px);font-weight:800;line-height:1.1;color:var(--text)}
.pm-bar{position:relative;height:14px;border-radius:7px;background:var(--bg);border:1px solid var(--border-mid)}
.pm-fill{display:block;height:100%;max-width:100%;border-radius:6px;background:var(--pm-c);transform-origin:left center}
.pm-mark{position:absolute;top:-5px;bottom:-5px;width:3px;margin-left:-1px;border-radius:2px;background:var(--text)}
.pm-scale{position:relative;height:18px;margin:4px 0 6px;font-size:12px;font-weight:700;color:var(--text)}
.pm-scale span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.pm-verdict{margin:0 0 6px;font-size:16px;font-weight:700;line-height:1.4;color:var(--text)}
.pm-focus{margin:0 0 10px;font-size:15px;line-height:1.4;color:var(--text)}
.pm a.pm-fix{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 20px;
  border-radius:999px;background:var(--text);color:var(--bg);font-weight:800;font-size:15px;text-decoration:none}
.pm a.pm-fix:hover,.pm a.pm-fix:focus-visible{color:var(--bg) !important;text-shadow:none !important;
  box-shadow:0 0 0 3px var(--border-mid)}
.pm-note,.pm-legend,.pm-intro{margin:10px 0 0;font-size:13px;line-height:1.45;color:var(--text-mid)}
.pm-map-h{margin:16px 0 8px;font-size:15px;font-weight:800;color:var(--text)}
.pm-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr));gap:8px}
.pm-tiles li{display:flex}
.pm a.pm-tile{flex:1;display:flex;flex-direction:column;gap:3px;min-height:84px;padding:10px 12px 10px 13px;
  border:1px solid var(--border-mid);border-left:7px solid var(--pm-c);border-radius:10px;background:var(--bg);
  color:var(--text);text-decoration:none}
.pm a.pm-untried{border-left-color:var(--border-mid)}
.pm a.pm-tile:hover,.pm a.pm-tile:focus-visible{color:var(--text) !important;text-shadow:none !important;
  border-color:var(--text);border-left-color:var(--pm-c)}
.pm-name{font-size:14px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}
.pm-state{font-size:13px;font-weight:800;color:var(--pm-c)}
.pm-num{margin-top:auto;font-size:13px;color:var(--text-mid)}
.pm-list{display:grid;gap:14px;margin:0 0 24px}
@media (min-width:900px){.pm-tiles{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}}
.pm-intro{margin:0 0 12px}
@media (prefers-reduced-motion:no-preference){
  .pm-fill{animation:pm-grow .7s cubic-bezier(.22,1,.36,1) both}
  @keyframes pm-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
}`;
}
