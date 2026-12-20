// Styles for the home section toggles and the "Arrange sections" panel (theme tokens only;
// injected once by syncArrangeBar before the first list render, so nothing restyles later).
// Text is --text, or --text-mid mixed 25% toward --text, and the arrange link --link mixed 20%
// toward --text (Collapse all and Expand all share the arrange look): the mixes the rest of the site measured at 4.5:1 or better in all 14 variants.
// The toggle's negative margins give it a 44px target without making the heading taller.
// Below 800px the heading with the tools gets 18px sides (like #hcat-bar) so the side tabs never
// cover them, and the tools take their own row.
export const HOME_CATS_CSS = `
.hcat-toggle{display:flex;align-items:center;gap:6px;width:100%;min-height:44px;margin:-14px 0;padding:0;border:0;background:none;font:inherit;letter-spacing:inherit;text-transform:inherit;text-align:left;cursor:pointer;color:color-mix(in srgb,var(--text-mid) 75%,var(--text))}
.cert-category-cards[hidden]{display:none}
.hcat-chev{flex:none}
.hcat-closed .hcat-chev{transform:rotate(-90deg)}
.hcat-toggle:hover{color:var(--text)}
.hcat-toggle:focus-visible,#hcat-bar button:focus-visible,.hcat-arrange:focus-visible,.hcat-fold:focus-visible,#hcat-bar select:focus-visible{outline:2px solid var(--text);outline-offset:2px}
#hcat-bar[hidden]{display:none}
.hcat-arrange,.hcat-fold{flex:none;min-height:44px;margin:-12px 0;padding:0 4px;border:0;background:none;font:inherit;font-size:14px;cursor:pointer;color:color-mix(in srgb,var(--link) 80%,var(--text));text-decoration:underline;text-underline-offset:3px}
#hcat-panel{margin:0 0 16px;padding:4px 16px 14px;border:1px solid var(--border-mid);border-radius:12px;background:var(--bg);color:var(--text)}
#hcat-panel fieldset{border:0;margin:0;padding:0;min-width:0}
#hcat-panel legend{padding:10px 0 0;font-weight:700;font-size:16px;color:var(--text)}
#hcat-panel .hcat-help{margin:6px 0 12px;font-size:14px;line-height:1.5;color:color-mix(in srgb,var(--text-mid) 75%,var(--text))}
#hcat-panel .hcat-rows{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px 28px}
#hcat-panel .hcat-row{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:15px}
#hcat-panel label{color:var(--text)}
#hcat-panel select{min-height:44px;min-width:8.5em;padding:0 8px;border:1px solid var(--border-mid);border-radius:8px;background:var(--bg);color:var(--text);font:inherit;font-size:15px}
#hcat-panel .hcat-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#hcat-panel .hcat-actions button{min-height:44px;padding:0 16px;border:1px solid var(--border-mid);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;font-size:15px;font-weight:600;cursor:pointer}
#hcat-panel .hcat-actions button:hover{background:var(--subtle);color:var(--text)}
#hcat-panel .hcat-actions .hcat-save{background:var(--text);border-color:var(--text);color:var(--bg)}
#hcat-panel .hcat-actions .hcat-save:hover{background:var(--text);color:var(--bg)}
#hcat-bar .hcat-status{margin:0;font-size:14px;color:var(--text)}
#hcat-bar .hcat-status:not(:empty){margin:0 0 10px}
@media (max-width:799px){#hcat-bar{padding:0 18px}.cert-list-heading:has(.hcat-tools){padding-left:18px;padding-right:18px}.hcat-tools{flex-basis:100%}}
.cert-list-heading .hcat-arrange,.cert-list-heading .hcat-fold{font-family:inherit;font-weight:500;letter-spacing:0;text-transform:none}
.hcat-fold[hidden]{display:none}
.cert-list-heading:has(.hcat-tools){flex-wrap:wrap;row-gap:12px}
.hcat-tools{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px}
.hcat-arrange:hover,.hcat-fold:hover{color:var(--text)}
`;
