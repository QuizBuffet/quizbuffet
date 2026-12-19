// Styles for the Save this course row and the Saved courses list, injected once (same
// pattern as js/components/promoTab/promoTabCss.js). Theme tokens only, no hard-coded colours.
export const OFFLINE_CSS = `
.qb-off{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:4px 0 8px;font-size:.92rem;color:var(--text-mid)}
.qb-off-btn{font:inherit;font-size:.92rem;font-weight:600;padding:6px 14px;border:1.5px solid var(--border-mid);border-radius:999px;background:var(--bg);color:var(--text);cursor:pointer}
.qb-off-btn:is(:hover,:focus-visible){border-color:var(--text);text-shadow:none}
.qb-off-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.qb-off-btn[disabled]{cursor:progress}
.qb-off-note{color:var(--text-mid)}
.qb-off-list{list-style:none;margin:0 0 12px;padding:0}
.qb-off-list li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:8px 0;border-bottom:1px solid var(--border-mid)}
.qb-off-list a{color:var(--text);font-weight:600}
.qb-off-lead{flex-basis:100%;color:var(--text)}
.qb-off a{color:var(--text);text-decoration:underline}
#saved-courses{margin:24px 0;scroll-margin-top:72px}
#saved-courses h2{font-size:1.15rem;margin:0 0 8px}
#home-saved{display:flex;flex-wrap:wrap;align-items:center;gap:0 16px;margin:14px 0;padding:4px 16px;border:1px solid var(--border-mid);border-radius:12px}
#home-saved h2{font-size:1rem;margin:0}
#home-saved .qb-off-links{margin:0}
#home-saved .qb-off-links a{padding:12px 0}
.qb-off-links{list-style:none;margin:0 0 6px;padding:0;display:flex;flex-wrap:wrap;gap:4px 16px}
.qb-off-links a{display:inline-block;padding:6px 0;color:var(--text);font-weight:600}
#home-saved .qb-off-all a{font-weight:400;text-decoration:underline}
`;
