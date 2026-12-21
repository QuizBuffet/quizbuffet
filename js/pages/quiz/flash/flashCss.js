// Styles for the Flashcards "card table", injected once on first use (the page stylesheet carries
// nothing for them). FIXED COLOURS, a documented exception like the home jumbotron: the game is a
// deep navy table with soft static colour glows (radial gradients), cream playing cards with a
// fine grid and a thin inner rule, periwinkle card backs with yellow dots, dark navy pills with
// white text and yellow, white, periwinkle, indigo or cream number circles, and a tangerine call
// to action with a dashed inner ring. It looks the same in every colour theme, light and dark
// (every text measured 4.5:1 or better against the pixels behind it, see CLAUDE.md). The serif
// is the site's Playfair Display (headings, the fan's term, the answer on a card's back).
// Layout: the screens fill the game frame (.flc-box: no zoom, full height). Wide screens (900px
// and up) put the intro's copy beside the fan and the round's piles beside the card; phones stack
// them with the buttons pinned at the bottom. Each face's .flc-in centres short content and
// scrolls long content inside the card (a fade at its bottom edge while more is below); --flc-t
// is the text scale fitFlash.js sets per face. Flip, fan, slide-in, swipe snap and the score pop
// are off with prefers-reduced-motion.
const CSS = `
.game-screen.flc-table { --ft-ink: #1c2947; --ft-mut: #565b68; --ft-cream: #fbf6ea; --ft-rule: #ddd1b6; --ft-text: #fff; --ft-soft: #c9d3e8; --ft-pill: #121f3e; --ft-or: #f3a265; --ft-peri: #6d86d6; --ft-dot: #ecd56e; --ft-yel: #f2d55c; --ft-ind: #3d55a6; --ft-green: #2b7347;
  color-scheme: dark; color: var(--ft-text); background-color: #182a55;
  background-image: radial-gradient(38vmax 30vmax at 8% 12%, rgba(98, 132, 205, 0.42), transparent 70%), radial-gradient(30vmax 26vmax at 96% 10%, rgba(84, 160, 190, 0.32), transparent 70%), radial-gradient(30vmax 24vmax at 90% 95%, rgba(86, 160, 140, 0.3), transparent 70%), radial-gradient(28vmax 22vmax at 6% 98%, rgba(190, 168, 90, 0.26), transparent 70%), linear-gradient(170deg, #23396b, #14224a 75%); }
.flc-table .gs-bar { max-width: none; border: 0; padding: 12px 20px; gap: 12px; }
.flc-table .gs-info { color: var(--ft-soft); gap: 10px; flex-wrap: nowrap; }
.flc-table .gs-exit { order: 2; border: 1.5px solid rgba(255, 255, 255, 0.45); background: transparent; color: var(--ft-text); }
.flc-table .gs-exit:is(:hover, :focus-visible) { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.flc-table .gs-exit:focus-visible { outline-color: #fff; }
.flc-table .gs-dialog { color-scheme: light; }
.flc-brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; color: var(--ft-text); }
.flc-logo { flex: none; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 600; font-size: 21px; }
.flc-slash { flex: none; color: var(--ft-soft); font-size: 18px; }
.flc-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 600; }
.flc-ptitle { display: none; }
.flc-info { font-size: 13px; color: var(--ft-soft); white-space: nowrap; }
.flc-tpills { flex: none; margin-left: auto; display: flex; gap: 10px; }
.flc-tpills:empty { display: none; }

.flc-pill { display: inline-flex; align-items: center; gap: 9px; min-height: 40px; box-sizing: border-box; padding: 4px 16px 4px 4px; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 999px; background: var(--ft-pill); color: var(--ft-text); font-size: 15px; font-weight: 700; line-height: 1.2; white-space: nowrap; }
.flc-pill > span { color: var(--ft-soft); font-weight: 600; }
.flc-pill > span b { color: var(--ft-text); font-weight: 800; margin-right: 4px; }
.flc-num { display: inline-grid; place-items: center; min-width: 32px; height: 32px; box-sizing: border-box; padding: 0 7px; border-radius: 999px; font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; color: var(--ft-ink); background: #fff; }
.flc-num-yellow { background: var(--ft-yel); }
.flc-num-peri { background: #b9c7f2; }
.flc-num-indigo { background: var(--ft-ind); color: #fff; }
.flc-num-cream { background: var(--ft-cream); color: var(--ft-green); }
.flc-pill.flc-pop .flc-num { animation: none; }
@media (prefers-reduced-motion: no-preference) { .flc-pill.flc-pop .flc-num { animation: flc-pop 0.45s ease-out; } }
@keyframes flc-pop { 40% { transform: scale(1.3); } }

.gs-fit.flc-box { zoom: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 4px 16px 14px; }
.flc-box > .flc-root { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.flc { --flc-t: 1; flex: 1; min-height: 0; width: 100%; max-width: 1240px; margin: 0 auto; box-sizing: border-box; }
.flc-in { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; }
.flc-mid { margin-block: auto; display: flex; flex-direction: column; }
.flc-in.flc-more { -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 56px), transparent); mask-image: linear-gradient(to bottom, black calc(100% - 56px), transparent); }
.flc a { color: var(--ft-text); }
[data-color="neon"] .flc a:hover { color: var(--ft-text) !important; text-shadow: none; }

/* intro and round done */
.flc-page { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(120px, 1fr) minmax(0, auto) auto; grid-template-areas: "fan" "copy" "foot"; gap: 14px; }
.flc-done { grid-template-rows: minmax(0, 1fr) auto; grid-template-areas: "copy" "foot"; max-width: 640px; }
.flc-copy { grid-area: copy; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.flc-done .flc-copy { margin-block: auto; }
.flc-chip-o { margin: 0; padding: 6px 14px; border-radius: 999px; background: var(--ft-or); color: var(--ft-ink); font-size: 13px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
.flc-h { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 600; font-size: clamp(2.2rem, 9.5vw, 3.4rem); line-height: 1.02; color: var(--ft-text); text-wrap: balance; }
.flc-lead { margin: 0; max-width: 34em; font-size: 1.05rem; line-height: 1.5; color: var(--ft-soft); }
.flc-pills { display: flex; flex-wrap: wrap; gap: 10px; margin: 2px 0 0; }
.flc-line { margin: 0; font-size: 1rem; line-height: 1.5; color: var(--ft-soft); }
.flc-strong { font-weight: 700; color: var(--ft-text); }
.flc-foot { grid-area: foot; display: flex; flex-direction: column; gap: 10px; }
.flc-go { display: flex; flex-direction: column; align-items: stretch; gap: 6px; }
.flc-size { display: flex; gap: 6px; margin-bottom: 6px; }
.flc-size-btn { flex: 1 1 0; min-width: 44px; max-width: 76px; min-height: 44px; padding: 0 10px; border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 999px; background: var(--ft-pill); color: var(--ft-text); font-family: inherit; font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums; cursor: pointer; }
.flc-size-btn:hover { border-color: rgba(255, 255, 255, 0.5); }
.flc-size-btn[aria-pressed="true"] { border-color: var(--ft-yel); background: var(--ft-yel); color: var(--ft-ink); }
.flc-size-btn:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
[data-color="neon"] .flc-table :is(h1, h2) { color: var(--ft-text) !important; text-shadow: none; animation: none; }
.flc-cta { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 60px; padding: 12px 30px; border: 0; border-radius: 999px; background: var(--ft-or); color: var(--ft-ink); font-family: inherit; font-size: 1.2rem; font-weight: 800; cursor: pointer; box-shadow: 0 6px 0 #0e1834, 0 14px 30px rgba(0, 0, 0, 0.3); }
.flc-cta::before { content: ''; position: absolute; inset: 6px; border: 2px dashed rgba(255, 255, 255, 0.75); border-radius: inherit; pointer-events: none; }
.flc-cta:is(:hover, :focus-visible) { background: #f6b17c; }
.flc-cta:focus-visible, .flc-btn:focus-visible, .flc-alt:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.flc-alt { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; font-weight: 700; font-size: 1rem; text-decoration: underline; text-underline-offset: 3px; }
.flc-arrow { flex: none; }
.flc-hint { margin: 0; font-size: 0.85rem; line-height: 1.45; color: var(--ft-soft); }
.flc-hint-wide { display: none; }
@media (hover: hover) and (pointer: fine) { .flc-hint-wide { display: block; } .flc-hint-touch { display: none; } }
.flc-intro .flc-hint-touch { display: none; }
.flc-caught { display: flex; flex-direction: column; gap: 2px; }
.flc-total { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 600; font-size: clamp(2.4rem, 11vw, 4rem); line-height: 1; color: var(--ft-yel); font-variant-numeric: lining-nums tabular-nums; }
.flc-best { display: flex; align-items: center; gap: 8px; margin: 0; font-weight: 700; color: var(--ft-text); }
.flc-best .flc-num { min-width: 28px; height: 28px; }
.flc-bar { width: 100%; height: 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.18); overflow: hidden; }
.flc-bar span { display: block; height: 100%; border-radius: inherit; background: var(--ft-yel); }

/* the fan */
.flc-fan { grid-area: fan; position: relative; min-height: 0; container-type: size; cursor: pointer; --u: min(1cqh, 0.8cqw); }
.flc-fc { position: absolute; left: 50%; top: 50%; box-sizing: border-box; width: calc(var(--u) * 60); height: calc(var(--u) * 86); border: calc(var(--u) * 2.4) solid var(--ft-cream); border-radius: calc(var(--u) * 6); background: radial-gradient(circle, var(--ft-dot) 18%, transparent 24%) 0 0 / calc(var(--u) * 5) calc(var(--u) * 5), var(--ft-peri); box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 5) rgba(4, 10, 30, 0.35); transform: translate(-50%, -50%) translate(calc(var(--u) * var(--x)), calc(var(--u) * var(--y))) rotate(var(--r)); }
.flc-fc:nth-child(1) { --x: 34; --y: 3; --r: 12deg; }
.flc-fc:nth-child(2) { --x: 22; --y: 0; --r: 7deg; }
.flc-fc:nth-child(3) { --x: 9; --y: -2; --r: 2deg; }
.flc-fc:nth-child(4) { --x: -4; --y: -2; --r: -3deg; }
.flc-fc:nth-child(5) { --x: -20; --y: 1; --r: -10deg; }
.flc-fc-front { display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: calc(var(--u) * 7) calc(var(--u) * 8) calc(var(--u) * 5); background: linear-gradient(rgba(28, 41, 71, 0.05) 1px, transparent 1px) 0 0 / 6px 6px, linear-gradient(90deg, rgba(28, 41, 71, 0.05) 1px, transparent 1px) 0 0 / 6px 6px, var(--ft-cream); color: var(--ft-ink); text-align: center; }
.flc-fc-front::after { content: ''; position: absolute; inset: calc(var(--u) * 1.6); border: 1.5px solid var(--ft-rule); border-radius: calc(var(--u) * 4); pointer-events: none; }
.flc-fc-dom { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: max(10px, calc(var(--u) * 3.4)); font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
.flc-fc-term { max-width: 100%; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-weight: 600; font-size: calc(var(--u) * var(--fs, 9)); line-height: 1.08; overflow-wrap: break-word; }
.flc-fc-tap { display: inline-flex; align-items: center; gap: 4px; font-size: max(10px, calc(var(--u) * 3.4)); font-weight: 700; color: var(--ft-mut); }
.flc-fc .flc-idx { font-size: 0; }
.flc-fc-tap { white-space: nowrap; }
@container (max-height: 170px) { .flc-fc-tap { display: none; } }
@media (prefers-reduced-motion: no-preference) { .flc-fc { animation: flc-deal 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; } .flc-fc:nth-child(2) { animation-delay: 0.05s; } .flc-fc:nth-child(3) { animation-delay: 0.1s; } .flc-fc:nth-child(4) { animation-delay: 0.15s; } .flc-fc:nth-child(5) { animation-delay: 0.2s; } }
@keyframes flc-deal { from { transform: translate(-50%, -50%) rotate(0deg); } }

/* a round */
.flc-play { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto auto; grid-template-areas: "segs" "pills" "stage" "actions" "hint"; gap: 12px; max-width: 680px; }
.flc-play .flc-foot { display: contents; }
.flc-rlabel, .flc-pile, .flc-pill-combo { display: none; }
.flc-segs { grid-area: segs; display: flex; gap: 4px; }
.flc-segs i { flex: 1; height: 5px; border-radius: 999px; background: rgba(255, 255, 255, 0.22); }
.flc-segs i.on { background: #fff; }
.flc-ppills { grid-area: pills; display: flex; gap: 6px; justify-content: center; flex-wrap: nowrap; min-width: 0; }
.flc-ppills .flc-pill { min-width: 0; }
.flc-ppills .flc-pill > span { overflow: hidden; text-overflow: ellipsis; }
.flc-ppills .flc-pill { min-height: 36px; padding-right: 11px; font-size: 14px; gap: 6px; }
@media (max-width: 380px) { .flc-ppills .flc-pill { font-size: 13px; padding-right: 9px; } }
.flc-ppills .flc-num { min-width: 28px; height: 28px; font-size: 13px; }
.flc-play .flc-hint { grid-area: hint; text-align: center; }

.flc-stage { grid-area: stage; min-height: 0; position: relative; perspective: 1600px; }
.flc-left-1 { margin-bottom: 10px; }
.flc-left-2 { margin-bottom: 18px; }
.flc-under { position: absolute; inset: 0; box-sizing: border-box; border-radius: 22px; background: #e9e1cc; box-shadow: 0 6px 18px rgba(4, 10, 30, 0.35); transform-origin: 50% 100%; transform: translateY(10px) scale(0.955); }
.flc-left-2 .flc-under:first-child { background: #d9cfb6; transform: translateY(18px) scale(0.91); }
.flc-drag { position: absolute; inset: 0; z-index: 1; touch-action: pan-y; transition: transform 0.2s ease-out; animation: flc-in 0.24s ease-out; }
.flc-drag.flc-dragging { transition: none; }
@keyframes flc-in { from { transform: translateY(14px) scale(0.965); } }
.flc-card { position: relative; height: 100%; border-radius: 22px; transform-style: preserve-3d; transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); cursor: pointer; outline: none; }
.flc-card.flc-flipped { transform: rotateY(180deg); }
.flc-face { --flc-panel: var(--ft-cream); position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; padding: 26px 26px 18px; border-radius: 22px; color: var(--ft-ink); background: linear-gradient(rgba(28, 41, 71, 0.045) 1px, transparent 1px) 0 0 / 7px 7px, linear-gradient(90deg, rgba(28, 41, 71, 0.045) 1px, transparent 1px) 0 0 / 7px 7px, var(--flc-panel); box-shadow: inset 0 0 0 9px var(--ft-cream), inset 0 0 0 10.5px var(--ft-rule), 0 18px 40px rgba(4, 10, 30, 0.45); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.flc-front { transform: rotateY(0deg); }
.flc-back { transform: rotateY(180deg); }
.flc-idx { position: absolute; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 3px; pointer-events: none; }
.flc-idx i { width: 7px; height: 7px; background: #e0643a; transform: rotate(45deg); }
.flc-idx-a { top: 14px; left: 14px; }
.flc-idx-b { bottom: 14px; right: 14px; transform: rotate(180deg); }
.flc-fc .flc-idx-a { top: calc(var(--u) * 3); left: calc(var(--u) * 3); }
.flc-fc .flc-idx-b { bottom: calc(var(--u) * 3); right: calc(var(--u) * 3); }
.flc-fc .flc-idx i { width: calc(var(--u) * 1.6); height: calc(var(--u) * 1.6); }

.flc-fhead { flex: none; display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-inline: 10px; font-size: 0.8rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
.flc-dom { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.flc-dom:empty { display: none; }
.flc-lvl { flex: none; margin-left: auto; display: inline-block; color: var(--ft-mut); letter-spacing: 0.02em; text-transform: none; font-size: 0.9rem; }
.flc-lvl::first-letter { text-transform: uppercase; }
.flc-q { margin: 0; font-size: calc(1.3rem * var(--flc-t)); line-height: 1.35; font-weight: 700; color: var(--ft-ink); text-align: center; text-wrap: balance; overflow-wrap: anywhere; }
.flc-q.flc-long { text-align: left; font-weight: 600; line-height: 1.45; text-wrap: pretty; }
.flc-face .q-code { margin: 14px 0 0; font-size: calc(0.95rem * var(--flc-t)); }
.flc-tap { flex: none; display: flex; align-items: center; justify-content: center; gap: 6px; margin: 0; font-size: 0.95rem; font-weight: 700; color: var(--ft-mut); }
.flc-back .flc-mid { align-items: flex-start; }
.flc-kicker { display: inline-block; margin-bottom: 10px; padding: 4px 10px; border-radius: 6px; background: #2d7a4d; color: #fff; font-size: 0.78rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
.flc-a { margin: 0; font-family: 'Playfair Display', 'QB Lining', Georgia, serif; font-size: calc(1.45rem * var(--flc-t)); line-height: 1.2; font-weight: 600; color: var(--ft-ink); overflow-wrap: anywhere; }
.flc-exp { align-self: stretch; margin: 14px 0 0; padding-top: 14px; border-top: 1px solid var(--ft-rule); font-size: calc(1.1rem * (0.4 + 0.6 * var(--flc-t))); line-height: 1.55; color: var(--ft-ink); overflow-wrap: anywhere; }

.flc-drag[data-swipe="yes"] .flc-face { --flc-panel: color-mix(in srgb, #cfe9d5 calc(var(--flc-sw, 0) * 100%), var(--ft-cream)); }
.flc-drag[data-swipe="no"] .flc-face { --flc-panel: color-mix(in srgb, #f4d3cb calc(var(--flc-sw, 0) * 100%), var(--ft-cream)); }
.flc-badge { position: absolute; top: 26px; z-index: 2; padding: 6px 16px; border: 3px solid var(--ft-ink); border-radius: 12px; background: var(--ft-cream); color: var(--ft-ink); font-size: 1.3rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; opacity: 0; pointer-events: none; }
.flc-badge-yes { left: 18px; transform: rotate(-10deg); opacity: var(--flc-sw, 0); }
.flc-badge-no { right: 18px; transform: rotate(10deg); opacity: var(--flc-sw, 0); }
.flc-badge.flc-far { opacity: 1; border-width: 4px; }

.flc-actions { grid-area: actions; display: grid; grid-template-columns: 1fr; gap: 12px; }
.flc-actions.flc-two { grid-template-columns: 1fr 1fr; }
.flc-btn { display: flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; min-height: 56px; padding: 10px 22px; border: 0; border-radius: 999px; background: var(--ft-cream); color: var(--ft-ink); font-family: inherit; font-size: 1.12rem; font-weight: 800; line-height: 1.2; text-align: center; cursor: pointer; box-shadow: 0 5px 0 #0e1834; }
.flc-btn:is(:hover, :focus-visible) { background: #fff; }
.flc-btn.flc-no { background: var(--ft-pill); color: var(--ft-text); box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.35), 0 5px 0 #0b1430; }
.flc-btn.flc-no:is(:hover, :focus-visible) { background: #1c2c52; }
.flc-btn.flc-yes { background: var(--ft-or); }
.flc-btn.flc-yes:is(:hover, :focus-visible) { background: #f6b17c; }

@media (min-width: 900px) {
  .flc-table .gs-bar { padding: 16px 32px; }
  .flc-page { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); grid-template-rows: minmax(0, auto) auto; grid-template-areas: "copy fan" "foot fan"; align-content: center; column-gap: 40px; row-gap: 26px; padding: 0 16px; }
  .flc-intro .flc-copy { align-self: end; }
  .flc-done { grid-template-columns: minmax(0, 1fr); grid-template-areas: "copy" "foot"; }
  .flc-fan { height: min(560px, 100%); align-self: center; }
  .flc-h { font-size: clamp(3.4rem, 6vw, 5.4rem); }
  .flc-lead { font-size: 1.15rem; }
  .flc-go { flex-direction: row; align-items: center; gap: 22px; flex-wrap: wrap; }
  .flc-cta { min-width: 260px; }
  .flc-pill-combo { display: inline-flex; }
}
@media (min-width: 900px) and (min-height: 560px) {
  .flc-play { max-width: 1240px; grid-template-columns: minmax(130px, 1fr) minmax(0, 780px) minmax(130px, 1fr); grid-template-rows: minmax(0, 1fr) auto auto; grid-template-areas: "draw stage known" ". actions ." "foot foot foot"; column-gap: 28px; row-gap: 22px; padding: 4px 16px 0; }
  .flc-play .flc-stage { max-height: 470px; width: 100%; align-self: center; height: 100%; }
  .flc-ppills { display: none; }
  .flc-play .flc-foot { grid-area: foot; display: flex; flex-direction: row; align-items: center; gap: 20px; padding-top: 18px; }
  .flc-rlabel { display: block; flex: none; font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ft-soft); }
  .flc-play .flc-segs { flex: 1; }
  .flc-play .flc-hint { flex: none; text-align: right; }
  .flc-actions { justify-self: center; min-width: 220px; }
  .flc-actions.flc-two { min-width: 440px; }
  .flc-pile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; }
  .flc-pile-draw { grid-area: draw; }
  .flc-pile-known { grid-area: known; }
  .flc-pcard { position: relative; box-sizing: border-box; width: 132px; height: 182px; border: 7px solid var(--ft-cream); border-radius: 14px; background: radial-gradient(circle, var(--ft-dot) 18%, transparent 24%) 0 0 / 11px 11px, var(--ft-peri); box-shadow: 3px 4px 0 #e3dac4, 6px 8px 0 #cfc5ad, 0 14px 30px rgba(4, 10, 30, 0.4); }
  .flc-pile-known .flc-pcard { border: 2.5px dashed rgba(255, 255, 255, 0.45); background: transparent; box-shadow: none; }
  .flc-pile-known.flc-has .flc-pcard { border: 7px solid var(--ft-cream); background: linear-gradient(rgba(28, 41, 71, 0.05) 1px, transparent 1px) 0 0 / 6px 6px, var(--ft-cream); box-shadow: 0 14px 30px rgba(4, 10, 30, 0.4); }
  .flc-pcard .flc-num { position: absolute; top: -18px; right: -18px; min-width: 46px; height: 34px; font-size: 16px; box-shadow: 0 3px 8px rgba(4, 10, 30, 0.35); }
  .flc-plabel { font-size: 13px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ft-soft); }
  .flc-face { padding: 38px 52px 24px; }
  .flc-q { font-weight: 700; }
}
@media (max-width: 899px) {
  .flc-table .gs-bar { padding: 8px 12px; }
  .flc-table .gs-exit { order: -1; width: 44px; height: 44px; padding: 0; justify-content: center; }
  .flc-table .gs-exit span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .flc-table .gs-exit svg { width: 16px; height: 16px; }
  .flc-brand { display: none; }
  .flc-ptitle { position: absolute; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; max-width: calc(100% - 220px); line-height: 1.25; text-align: center; }
  .flc-pname { font-size: 17px; font-weight: 800; color: var(--ft-text); }
  .flc-info:empty { display: none; }
  .flc-table .gs-info { position: static; }
  .flc-table .gs-bar { position: relative; }
  .flc-tpills .flc-pill { min-height: 36px; padding-right: 12px; }
  .flc-tpills .flc-num { min-width: 28px; height: 28px; }
  .flc-tpills .flc-pill > span { font-size: 0; }
  .flc-tpills .flc-pill > span b { font-size: 15px; margin: 0; }
  .flc-intro .flc-foot { gap: 4px; }
  .flc-intro .flc-hint { display: none; }
  .flc-cta { width: 100%; }
}
@media (max-width: 899px) and (min-width: 600px) { .flc-page, .flc-play { max-width: 620px; } }
@media (max-height: 700px) and (max-width: 899px) { .flc-h { font-size: clamp(1.9rem, 8.4vw, 2.6rem); } .flc-lead { font-size: 0.95rem; line-height: 1.4; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; } .flc-intro { grid-template-rows: minmax(100px, 1fr) minmax(0, auto) auto; } .flc-copy { gap: 8px; } .flc-chip-o { padding: 4px 12px; font-size: 12px; } .flc-intro .flc-pills { gap: 6px; } .flc-intro .flc-pills .flc-pill { min-height: 34px; padding-right: 10px; gap: 6px; font-size: 13px; } .flc-intro .flc-pills .flc-num { min-width: 26px; height: 26px; font-size: 12px; } .flc-play { gap: 9px; } .flc-cta { min-height: 54px; } .flc-btn { min-height: 52px; } }
@media (prefers-reduced-motion: reduce) { .flc-card, .flc-drag { transition: none; } .flc-drag { animation: none; } }
`;

export function flashCss() {
  if (document.getElementById('flc-css')) return;
  const style = document.createElement('style');
  style.id = 'flc-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
