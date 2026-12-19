// Styles for #home-continue (theme tokens only; injected once by renderHomeContinue). Below 800px the
// 18px side margin keeps the left and right pull-out tabs off it, like #home-saved. Sub lines
// use --text-mid mixed 25% toward --text and links --link mixed 20% toward --text, the same
// mixes the rest of the site measured at 4.5:1 or better in all 14 theme variants.
export const HOME_CONTINUE_CSS = `
#home-continue{margin:14px 0;padding:6px 16px 10px;border:1px solid var(--border-mid);border-radius:12px;--hc-sub:color-mix(in srgb,var(--text-mid) 75%,var(--text));--hc-link:color-mix(in srgb,var(--link) 80%,var(--text))}
#home-continue h2{font-size:1rem;margin:8px 0 2px}
#home-continue .hc-list{list-style:none;margin:0;padding:0}
#home-continue .hc-go{display:flex;align-items:center;gap:12px;min-height:44px;padding:8px 10px;margin:0 -10px;border-radius:8px;color:var(--text);text-decoration:none}
#home-continue .hc-go:hover,#home-continue .hc-go:focus-visible{background:var(--subtle);color:var(--text)}
#home-continue .hc-txt{display:flex;flex-direction:column;min-width:0;flex:1}
#home-continue .hc-name{font-weight:700}
#home-continue .hc-sub{font-size:.9rem;color:var(--hc-sub)}
#home-continue .hc-arrow{font-weight:700}
#home-continue .hc-streak{margin-top:6px;padding-top:8px}
#home-continue .hc-list + .hc-streak{border-top:1px solid var(--border)}
#home-continue .hc-line{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:0;color:var(--text)}
#home-continue .hc-flame{flex:none;color:var(--accent)}
#home-continue .hc-today,#home-continue .hc-note{color:var(--hc-sub);font-size:.9rem}
#home-continue .hc-line2{display:flex;flex-wrap:wrap;align-items:center;gap:0 12px;margin:2px 0 0;color:var(--text)}
#home-continue .hc-link{display:inline-flex;align-items:center;min-height:44px;color:var(--hc-link);text-decoration:underline;font-weight:600}
#home-continue .hc-note{margin:2px 0 0}
.container-home.is-searching > #home-continue{display:none}
@media (max-width:800px){html #home-continue{margin-inline:18px}}
[data-color="neon"] #home-continue a:is(:hover,:focus-visible){color:var(--text) !important;text-shadow:none}
`;
