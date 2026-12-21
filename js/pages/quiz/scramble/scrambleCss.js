// Styles for Word Scramble, injected once on first use (the page stylesheet carries nothing for
// them). Class prefix scr-. FIXED COLOURS, a documented exception like Flashcards: a quiet
// letterpress workshop on oatmeal paper (#EAE2D3, a cream glow at the top, a faint saffron glow
// bottom right and a CSS-only grain: an inline SVG noise in the background, no file), bevelled
// type blocks in cream, saffron, denim and tomato, a denim rack with sunken cells, a saffron clue
// card with a tack, a fuse bar, a split-flap score, a tomato streak coin and rubber-stamp
// buttons. It looks the same in every colour theme, light and dark. Text is charcoal; tomato
// text is #B6431A on cream and #9E3812 on the paper (#B6431A is 4.29:1 there); white text sits
// only on the darker tomato #C84E22 to #BD481E and on denim. Every text measured 4.5:1 or better
// against the real pixels (see CLAUDE.md). Serif: the site's Playfair Display with 'QB Lining'
// digits; UI text: Nunito. The frame is not zoomed (.scr-box fills it); on a short screen the clue
// card scrolls inside itself. Phones (under 720px) stack the same objects with the stamp buttons
// pinned at the bottom. Block drop, wrong shake, stamp slam, flap turn and the fuse ease run only
// with prefers-reduced-motion: no-preference.
const SERIF = "'Playfair Display', 'QB Lining', Georgia, serif";
const UI = "Nunito, system-ui, sans-serif";
const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .16 0 0 0 0 .15 0 0 0 0 .14 0 0 0 .7 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E\")";

const CSS = `
.game-screen.scr-room { --sc-oat: #EAE2D3; --sc-cream: #FFFBF1; --sc-cream2: #F3EBDA; --sc-saf: #F2B233; --sc-safE: #C98A10; --sc-den: #3F5A8A; --sc-den2: #2E4470; --sc-denE: #22355A; --sc-tom: #DF5A2A; --sc-tomT: #B6431A; --sc-tomInk: #9E3812; --sc-ink: #2A2724; --sc-tan: #B8A98B; --sc-lab: #5E554C;
  color-scheme: light; color: var(--sc-ink); font-family: ${UI};
  background-color: var(--sc-oat);
  background-image: ${GRAIN}, radial-gradient(80vmax 36vmax at 50% -8%, rgba(255, 251, 241, 0.85), transparent 70%), radial-gradient(40vmax 30vmax at 104% 104%, rgba(242, 178, 51, 0.2), transparent 70%); }
.scr-room .gs-bar { max-width: none; padding: 10px 24px; gap: 16px; border-bottom: 1px solid rgba(184, 169, 139, 0.75); }
.scr-room .gs-info { flex-wrap: nowrap; gap: 20px; min-width: 0; overflow: hidden; color: var(--sc-ink); }
.scr-room .gs-exit { flex: none; gap: 6px; min-height: 40px; padding: 4px 14px; border: 2px solid var(--sc-den); border-radius: 8px; background: transparent; color: var(--sc-den); font: 700 13px/1 ${UI}; letter-spacing: 0.12em; text-transform: uppercase; }
.scr-room .gs-exit:is(:hover, :focus-visible) { background: rgba(63, 90, 138, 0.09); border-color: var(--sc-den); }
.scr-room .gs-exit:focus-visible { outline: 3px solid var(--sc-ink); outline-offset: 2px; }
.scr-room .gs-dialog { color-scheme: light; }
.scr-brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; margin-right: auto; }
.scr-logo { flex: none; font: 600 20px/1.2 ${SERIF}; color: var(--sc-ink); }
.scr-slash { flex: none; color: var(--sc-lab); }
.scr-bname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; font-weight: 700; color: var(--sc-ink); }
.scr-ptitle { display: none; }
.scr-lab { font: 700 11px/1.2 ${UI}; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sc-lab); white-space: nowrap; }
.scr-hprog, .scr-hstat { flex: none; display: flex; align-items: center; gap: 9px; }
.scr-dots { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 5px; }
.scr-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sc-tan); }
.scr-dot-ok { background: var(--sc-saf); box-shadow: inset 0 0 0 1px var(--sc-safE); }
.scr-dot-skip { background: var(--sc-tom); }
.scr-dot-now { background: var(--sc-ink); }
.scr-flaps { display: inline-flex; gap: 3px; }
.scr-flap { position: relative; width: 30px; height: 42px; display: grid; place-items: center; border-radius: 5px; background: linear-gradient(#3A3632, var(--sc-ink)); color: var(--sc-cream); font: 600 30px/1 ${SERIF}; font-variant-numeric: lining-nums tabular-nums; box-shadow: inset 0 1px rgba(255, 255, 255, 0.12), 0 2px 0 #14120F; }
.scr-flap::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgba(0, 0, 0, 0.6); }
.scr-coinw { display: inline-flex; align-items: center; gap: 6px; }
.scr-coin { display: inline-grid; place-items: center; min-width: 36px; height: 36px; padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: linear-gradient(#C84E22, #B5461C); color: #fff; font: 600 19px/1 ${SERIF}; font-variant-numeric: lining-nums; box-shadow: inset 0 1px rgba(255, 255, 255, 0.28), 0 3px 0 #8A3311, 0 6px 10px -4px rgba(42, 39, 36, 0.5); }
.scr-x2 { display: inline-grid; place-items: center; height: 24px; padding: 0 8px; border-radius: 999px; background: var(--sc-den); color: #fff; font: 700 13px/1 ${UI}; }
.scr-clock { font: 600 22px/1 ${SERIF}; color: var(--sc-ink); font-variant-numeric: lining-nums tabular-nums; }
.scr-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

.gs-fit.scr-box { zoom: 1; height: 100%; max-width: none; display: flex; flex-direction: column; padding: 0 16px; }
.scr-box > #scramble { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.scr { flex: 1; min-height: 0; width: 100%; max-width: 800px; margin: 0 auto; box-sizing: border-box; display: flex; flex-direction: column; padding: 18px 0 16px; color: var(--sc-ink); }
.scr a { color: var(--sc-den); }
[data-color="neon"] .scr-room a:is(:hover, :focus-visible) { color: var(--sc-den) !important; text-shadow: none; }
[data-color="neon"] .scr-room :is(h1, h2) { color: var(--sc-ink) !important; text-shadow: none; animation: none; }

/* type blocks (tray, title, CTA-free): 8px radius, face gradient, bevel and a 7px side */
.scr-blk { --top: #FFFBF1; --face: #F3EBDA; --hi: #fff; --edge: #E4D8C0; --side: #B8A98B; box-sizing: border-box; width: var(--b); height: var(--b); display: inline-grid; place-items: center; padding: 0; margin: 0 0 9px; border: 0; border-radius: 8px; background: linear-gradient(var(--top), var(--face)); color: var(--sc-ink); font: 600 calc(var(--b) * 0.52)/1 ${SERIF}; transform: rotate(var(--r, 0deg)); box-shadow: inset 0 2px var(--hi), inset 0 -3px var(--edge), 0 7px var(--side), 0 9px rgba(42, 39, 36, 0.35), 0 16px 22px -12px rgba(42, 39, 36, 0.6); }
.scr-c-saf { --top: #F6C04F; --face: #F2B233; --hi: rgba(255, 255, 255, 0.55); --edge: #DDA024; --side: #C98A10; }
.scr-c-den { --top: #4A679A; --face: #3F5A8A; --hi: rgba(255, 255, 255, 0.28); --edge: #344D79; --side: #22355A; color: var(--sc-cream); }
.scr-c-tom { --top: #C84E22; --face: #BD481E; --hi: rgba(255, 255, 255, 0.3); --edge: #AD411A; --side: #8A3311; color: #fff; }

/* start */
.scr-start { align-items: center; justify-content: center; gap: 16px; text-align: center; overflow-y: auto; }
.scr-smid { display: contents; }
.scr-kicker { order: 1; margin: 0; font: 700 12px/1.3 ${UI}; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sc-tomInk); }
.scr-title { order: 2; container-type: inline-size; width: 100%; max-width: 720px; display: flex; flex-direction: column; align-items: center; gap: 12px; margin: 2px 0 6px; }
.scr-trow { --b: clamp(28px, calc((100cqi - (var(--n) - 1) * 10px) / var(--n)), 64px); display: flex; justify-content: center; gap: 10px; }
.scr-trow1 { --b: clamp(40px, calc((100cqi - (var(--n) - 1) * 12px) / var(--n)), 82px); gap: 12px; }
.scr-rules { order: 3; margin: 0; max-width: 540px; font-size: 16px; line-height: 1.55; color: var(--sc-ink); }
.scr-snote { order: 4; margin: 0; font-size: 14px; line-height: 1.5; color: var(--sc-lab); }
.scr-go { order: 5; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 26px; margin-top: 8px; }
.scr-facts { order: 6; display: flex; justify-content: center; margin: 10px 0 0; }
.scr-fact { padding: 0 24px; border-left: 1px solid rgba(184, 169, 139, 0.8); }
.scr-fact:first-child { border-left: 0; }
.scr-fact dd { margin: 4px 0 0; font: 600 24px/1.2 ${SERIF}; color: var(--sc-ink); font-variant-numeric: lining-nums; }
.scr-tomtext { color: var(--sc-tomInk); }
.scr-dentext { color: var(--sc-den); }
.scr-cta { display: inline-flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; min-height: 48px; padding: 0 24px; border: 0; border-radius: 10px; font: 700 16px/1.2 ${UI}; cursor: pointer; text-decoration: none; touch-action: manipulation; }
.scr-cta-tom { background: linear-gradient(#C84E22, #BD481E); color: #fff; box-shadow: inset 0 1px rgba(255, 255, 255, 0.25), 0 5px 0 #8A3311, 0 10px 18px -8px rgba(42, 39, 36, 0.5); }
.scr-cta-den { background: linear-gradient(#4A679A, #3F5A8A); color: #fff; box-shadow: inset 0 1px rgba(255, 255, 255, 0.22), 0 5px 0 var(--sc-denE), 0 10px 18px -8px rgba(42, 39, 36, 0.5); }
.scr-cta-big { min-height: 54px; padding: 0 34px; font-size: 17px; }
.scr-cta:active { transform: translateY(3px); }
.scr-cta:focus-visible, .scr-qlink:focus-visible, .scr-listd summary:focus-visible { outline: 3px solid var(--sc-ink); outline-offset: 3px; }
.scr .scr-qlink { display: inline-flex; align-items: center; min-height: 44px; color: var(--sc-den); font-size: 15px; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }

/* playing */
.scr-play { container-type: inline-size; gap: 12px; padding-top: 22px; }
.scr-cardw { position: relative; flex: 0 1 auto; min-height: var(--cmin, 0px); display: flex; flex-direction: column; margin: 0 10px 6px; transform: rotate(-1.2deg); }
.scr-card { flex: 0 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 18px 24px 14px; border-radius: 6px; background-color: var(--sc-saf); background-image: linear-gradient(var(--sc-saf) 0 44px, transparent 44px), repeating-linear-gradient(to bottom, rgba(150, 98, 6, 0.28) 0 1px, transparent 1px 32px); background-position: 0 0, 0 46px; background-repeat: no-repeat, repeat; background-attachment: local; box-shadow: 0 1px 0 var(--sc-safE), 0 12px 20px -10px rgba(42, 39, 36, 0.5); }
.scr-tack { position: absolute; z-index: 1; top: -9px; left: 50%; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: radial-gradient(circle at 35% 32%, #F59A72, var(--sc-tom) 52%, #A8401A); box-shadow: 0 3px 4px rgba(42, 39, 36, 0.45); }
.scr-clue-k { margin: 0 0 4px; font: 700 11px/1.3 ${UI}; letter-spacing: 0.14em; text-transform: uppercase; color: #4F4436; }
.scr-clue { margin: 0; font: 600 clamp(20px, 3.4cqi, 32px)/1.3 ${SERIF}; color: var(--sc-ink); overflow-wrap: break-word; }
.scr-long .scr-clue { font-size: clamp(18px, 2.7cqi, 25px); }
.scr-fuserow { flex: none; display: flex; align-items: center; gap: 12px; padding: 0 10px; }
.scr-fuse { flex: 1; height: 8px; border-radius: 99px; background: rgba(184, 169, 139, 0.5); overflow: hidden; }
.scr-fuse-in { display: block; width: 100%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--sc-tom), var(--sc-saf)); }
.scr-worth { flex: none; min-width: 4.4em; text-align: right; font: 600 22px/1 ${SERIF}; color: var(--sc-ink); font-variant-numeric: lining-nums tabular-nums; }
.scr-pcoin { display: none; }
.scr-rack { flex: none; margin: 0 10px 14px; padding: 16px 20px; border-radius: 14px; background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.035) 0 1px, transparent 1px 14px), linear-gradient(var(--sc-den), var(--sc-den2)); box-shadow: inset 0 2px rgba(255, 255, 255, 0.18), inset 0 -6px rgba(0, 0, 0, 0.18), 0 14px 0 #1B2A47, 0 20px 24px -10px rgba(42, 39, 36, 0.5); }
.scr-slots { --one: calc((100cqi - 70px - (var(--scr-t) - var(--scr-g)) * 6px - (var(--scr-g) - 1) * 28px) / var(--scr-t)); display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 28px; }
.scr-w { --s: max(min(58px, var(--one)), min(38px, calc((100cqi - 60px - (var(--scr-n) - 1) * 6px) / var(--scr-n)))); display: flex; align-items: center; gap: 6px; }
.scr-slot { box-sizing: border-box; width: var(--s); height: calc(var(--s) * 1.08); display: inline-grid; place-items: center; padding: 0; border: 0; border-radius: 6px; background: rgba(15, 24, 45, 0.42); box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.45), inset 0 -1px rgba(255, 255, 255, 0.08); color: var(--sc-ink); font: 600 calc(var(--s) * 0.56)/1 ${SERIF}; cursor: pointer; touch-action: manipulation; }
.scr-slot:disabled { cursor: default; }
.scr-slot.scr-on { background: linear-gradient(#FFFBF1, #F3EBDA); box-shadow: inset 0 2px #fff, inset 0 -3px #E4D8C0, 0 4px 0 #B8A98B, 0 6px 6px -2px rgba(0, 0, 0, 0.35); }
.scr-slot.scr-lock { background: linear-gradient(#4D6A9E, #3F5A8A); color: var(--sc-cream); box-shadow: inset 0 2px rgba(255, 255, 255, 0.3), inset 0 -3px #344D79, 0 4px 0 #182742, 0 6px 6px -2px rgba(0, 0, 0, 0.4); }
.scr-solved .scr-slot { background: linear-gradient(#F6C04F, #F2B233); color: var(--sc-ink); box-shadow: inset 0 2px rgba(255, 255, 255, 0.55), inset 0 -3px #DDA024, 0 4px 0 var(--sc-safE), 0 6px 6px -2px rgba(0, 0, 0, 0.35); }
.scr-skipped .scr-slot, .scr-wrong .scr-slot.scr-on:not(.scr-lock) { background: linear-gradient(#C84E22, #BD481E); color: #fff; box-shadow: inset 0 2px rgba(255, 255, 255, 0.3), inset 0 -3px #AD411A, 0 4px 0 #7A2D0F, 0 6px 6px -2px rgba(0, 0, 0, 0.35); }
.scr-slot:focus-visible { outline: 3px solid var(--sc-cream); outline-offset: 2px; }
.scr-fix { align-self: center; color: var(--sc-cream); font: 600 calc(var(--s) * 0.56)/1 ${SERIF}; }
.scr-msg { flex: none; min-height: 1.4em; margin: -4px 0 0; text-align: center; font-size: 15px; font-weight: 700; line-height: 1.4; color: var(--sc-ink); }
.scr-solved .scr-msg, .scr-skipped .scr-msg { position: absolute; width: 1px; height: 1px; min-height: 0; overflow: hidden; clip: rect(0 0 0 0); }
.scr-tray { flex: none; --b: clamp(44px, calc((100cqi - 20px - (var(--tw) - 1) * 14px) / var(--tw)), min(var(--bmax, 88px), 11.5vh)); display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 14px; box-sizing: border-box; width: 100%; max-width: calc(var(--tw) * var(--b) + (var(--tw) - 1) * 14px + 24px); margin: 0 auto; padding: 0 10px; }
.scr-tile { cursor: pointer; touch-action: manipulation; }
.scr-tile:hover { filter: brightness(1.03); }
.scr-tile:active:not(:disabled) { transform: translateY(5px) rotate(var(--r, 0deg)); box-shadow: inset 0 2px var(--hi), inset 0 -3px var(--edge), 0 2px var(--side), 0 3px rgba(42, 39, 36, 0.35); }
.scr-tile.scr-gone { visibility: hidden; }
.scr-tile:focus-visible { outline: 3px solid var(--sc-ink); outline-offset: 3px; }
.scr-foot { flex: none; margin-top: auto; display: flex; flex-direction: column; align-items: center; gap: 8px; padding-top: 10px; }
.scr-tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.scr-stampbtn { display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 20px; border: 2.5px solid currentColor; border-radius: 9px; background: rgba(255, 251, 241, 0.4); font: 700 13px/1.1 ${UI}; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transform: rotate(-0.6deg); touch-action: manipulation; }
.scr-stampbtn:nth-child(2) { transform: rotate(0.5deg); }
.scr-stampbtn:nth-child(3) { transform: rotate(-0.3deg); }
.scr-den { color: var(--sc-den); }
.scr-tomb { color: var(--sc-tomInk); border-color: var(--sc-tom); }
.scr-stampbtn:hover:not(:disabled) { background: rgba(255, 251, 241, 0.85); }
.scr-stampbtn:disabled { opacity: 0.45; cursor: default; }
.scr-stampbtn:focus-visible { outline: 3px solid var(--sc-ink); outline-offset: 3px; }
.scr-narrow { display: none; }
.scr-keys { display: none; margin: 0; font-size: 12px; color: var(--sc-lab); }
@media (hover: hover) and (pointer: fine) { .scr-keys { display: block; } }

/* solved or skipped panel */
.scr-panel { flex: 0 1 auto; min-height: 0; overflow: hidden; display: flex; align-items: center; gap: 12px 20px; margin: 0 10px; padding: 14px 18px; border-radius: 10px; background: var(--sc-cream); box-shadow: 0 1px 0 #E4D8C0, 0 14px 24px -12px rgba(42, 39, 36, 0.5); }
.scr-stamp { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border: 2.5px solid currentColor; border-radius: 7px; font: 700 13px/1 ${UI}; letter-spacing: 0.14em; text-transform: uppercase; transform: rotate(-4deg); white-space: nowrap; }
.scr-panel-set .scr-stamp { color: var(--sc-den); }
.scr-panel-skip .scr-stamp { color: var(--sc-tomT); }
.scr-phead { flex: none; display: flex; align-items: center; gap: 18px; }
.scr-pbody { flex: 1 1 auto; min-width: 0; min-height: 0; max-height: 100%; overflow-y: auto; overscroll-behavior: contain; }
.scr-panel .scr-cta { flex: none; }
.scr-gain { font: 600 40px/1 ${SERIF}; color: var(--sc-tomT); font-variant-numeric: lining-nums; white-space: nowrap; }
.scr-pterm { margin: 0; font-size: 15px; line-height: 1.5; color: var(--sc-ink); }
.scr-pterm b { font-weight: 700; margin-right: 4px; }
.scr-pnote { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: var(--sc-lab); }

/* round over */
.scr-end { align-items: center; text-align: center; overflow-y: auto; overscroll-behavior: contain; }
.scr-emid { display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%; max-width: 640px; margin-block: auto; }
.scr-end .scr-kicker, .scr-end .scr-rules, .scr-end .scr-snote, .scr-end .scr-go { order: 0; }
.scr-flaps-big { gap: 6px; }
.scr-flaps-big .scr-flap { width: 64px; height: 88px; border-radius: 9px; font-size: 62px; box-shadow: inset 0 1px rgba(255, 255, 255, 0.12), 0 4px 0 #14120F, 0 14px 22px -12px rgba(42, 39, 36, 0.6); }
.scr-head { margin: 4px 0 0; font: 600 clamp(28px, 5vw, 44px)/1.1 ${SERIF}; color: var(--sc-ink); }
.scr-dots-big { gap: 8px; }
.scr-dots-big .scr-dot { width: 14px; height: 14px; }
.scr-end .scr-rec { color: var(--sc-tomInk); font-weight: 700; }
.scr-listd { width: 100%; margin-top: 4px; text-align: left; }
.scr-listd summary { display: flex; align-items: center; justify-content: center; min-height: 44px; color: var(--sc-den); font-weight: 700; cursor: pointer; }
.scr-list { margin: 6px 0 0; padding: 0; list-style: none; border-top: 1px solid rgba(184, 169, 139, 0.8); }
.scr-list li { padding: 9px 0; border-bottom: 1px solid rgba(184, 169, 139, 0.8); font-size: 15px; line-height: 1.45; color: var(--sc-ink); }
.scr-list .scr-r { float: right; margin-left: 10px; font-weight: 700; color: var(--sc-ink); }

/* tablets and small laptops: the round's bar drops the brand, then the stat labels */
@media (min-width: 720px) and (max-width: 1099px) { .scr-room.scr-at-play .scr-brand { display: none; } .scr-room.scr-at-play .scr-hprog { margin-right: auto; } }
@media (min-width: 720px) and (max-width: 899px) { .scr-hstat .scr-lab { display: none; } .scr-room .gs-info { gap: 14px; } }

/* phones */
@media (max-width: 719px) {
  .scr-room .gs-bar { padding: 8px 12px; gap: 8px; }
  .scr-room .gs-exit { order: -1; width: 46px; min-width: 46px; height: 46px; min-height: 46px; padding: 0; justify-content: center; border: 1.5px solid rgba(42, 39, 36, 0.55); border-radius: 50%; color: var(--sc-ink); }
  .scr-room .gs-exit span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .scr-room .gs-exit svg { width: 16px; height: 16px; }
  .scr-room .gs-info { gap: 8px; }
  .scr-room:not(.scr-at-play) .gs-info { padding-right: 54px; }
  .scr-brand, .scr-hprog, .scr-hstreak, .scr-hclock, .scr-hscore .scr-lab { display: none; }
  .scr-ptitle { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .scr-pname { font: 700 17px/1.25 ${UI}; color: var(--sc-ink); }
  .scr-psub { font: 700 11px/1.3 ${UI}; letter-spacing: 0.12em; text-transform: uppercase; color: var(--sc-lab); white-space: nowrap; }
  .scr-psub .scr-clock { font: inherit; color: inherit; }
  .scr-flap { width: 24px; height: 36px; font-size: 25px; border-radius: 4px; }
  .gs-fit.scr-box { padding: 0 12px; }
  .scr { padding: 12px 0 calc(10px + env(safe-area-inset-bottom)); }
  .scr-start { justify-content: flex-start; gap: 0; }
  .scr-smid { display: flex; flex-direction: column; align-items: center; gap: 14px; margin-block: auto; padding: 8px 0; }
  .scr-smid > * { order: 0; }
  .scr-fact4 { display: none; }
  .scr-trow1 { --b: clamp(40px, calc((100cqi - (var(--n) - 1) * 12px) / var(--n)), 58px); }
  .scr-fact { padding: 0 16px; border: 0; }
  .scr-go { flex-direction: column; flex-wrap: nowrap; gap: 6px; width: 100%; margin-top: 12px; }
  .scr-go .scr-cta-big { width: 100%; }
  .scr-play { gap: 10px; padding-top: 16px; }
  .scr-cardw { margin: 0 2px 4px; }
  .scr-card { padding: 14px 16px 12px; }
  .scr-clue { font-size: clamp(18px, 5.4cqi, 22px); }
  .scr-long .scr-clue { font-size: clamp(16px, 4.7cqi, 19px); }
  .scr-fuserow { padding: 0 2px; }
  .scr-fuselab { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .scr-pcoin { display: inline-flex; }
  .scr-coin { min-width: 40px; height: 40px; font-size: 20px; }
  .scr-rack { margin: 0 2px 10px; padding: 12px 12px; box-shadow: inset 0 2px rgba(255, 255, 255, 0.18), inset 0 -6px rgba(0, 0, 0, 0.18), 0 10px 0 #1B2A47, 0 16px 20px -10px rgba(42, 39, 36, 0.5); }
  .scr-slots { --one: calc((100cqi - 34px - (var(--scr-t) - var(--scr-g)) * 5px - (var(--scr-g) - 1) * 18px) / var(--scr-t)); gap: 10px 18px; }
  .scr-w { --s: max(min(44px, var(--one)), min(30px, calc((100cqi - 30px - (var(--scr-n) - 1) * 5px) / var(--scr-n)))); gap: 5px; }
  .scr-tray { --b: clamp(38px, calc((100cqi - 8px - (var(--tp) - 1) * 10px) / var(--tp)), min(56px, 8vh)); max-width: calc(var(--tp) * var(--b) + (var(--tp) - 1) * 10px + 6px); gap: 10px; padding: 0 2px; }
  .scr-tray .scr-blk { box-shadow: inset 0 2px var(--hi), inset 0 -3px var(--edge), 0 6px var(--side), 0 8px rgba(42, 39, 36, 0.3), 0 14px 18px -10px rgba(42, 39, 36, 0.55); margin-bottom: 7px; }
  .scr-tools { gap: 8px; flex-wrap: nowrap; }
  .scr-stampbtn { padding: 0 14px; letter-spacing: 0.1em; }
  .scr-wide { display: none; }
  .scr-narrow { display: inline; }
  .scr-panel { flex-direction: column; align-items: stretch; gap: 10px; margin: 0 2px; padding: 12px 14px; }
  .scr-pbody { flex: 0 1 auto; max-height: none; }
  .scr-gain { font-size: 34px; }
  .scr-flaps-big .scr-flap { width: 54px; height: 76px; font-size: 52px; }
}

/* short phones: smaller blocks and cells, tighter gaps, so the stamp buttons stay on screen */
@media (max-width: 719px) and (max-height: 700px) {
  .scr-play { gap: 7px; padding-top: 12px; }
  .scr-tray { --b: clamp(36px, calc((100cqi - 8px - (var(--tp) - 1) * 10px) / var(--tp)), min(56px, 6.6vh)); gap: 8px 10px; }
  .scr-tray .scr-blk { margin-bottom: 5px; }
  .scr-slot { height: var(--s); }
  .scr-rack { padding: 9px 10px; margin-bottom: 8px; }
  .scr-slots { row-gap: 7px; }
  .scr-msg { min-height: 1.2em; font-size: 14px; }
}

@media (prefers-reduced-motion: no-preference) {
  .scr-slot.scr-pop { animation: scr-drop 0.18s ease-out; }
  .scr-slots.scr-wrong .scr-w { animation: scr-shake 0.28s ease-in-out 2; }
  .scr-stamp { animation: scr-stamp 0.25s cubic-bezier(0.2, 1.4, 0.4, 1) both; }
  .scr-panel { animation: scr-slide 0.25s ease-out both; }
  .scr-fuse-in { transition: width 1s linear; }
  .scr-flap.scr-flip { animation: scr-flip 0.42s ease-out; }
  .scr-tile, .scr-cta, .scr-stampbtn { transition: transform 0.12s, box-shadow 0.12s; }
}
@keyframes scr-drop { from { transform: translateY(-26px); } }
@keyframes scr-shake { 20%, 60% { transform: translateX(-7px); } 40%, 80% { transform: translateX(7px); } }
@keyframes scr-stamp { from { transform: rotate(-4deg) scale(1.6); } }
@keyframes scr-slide { from { transform: translateY(14px); } }
@keyframes scr-flip { from { transform: perspective(200px) rotateX(-90deg); } }
`;

export function scrambleCss() {
  if (document.getElementById('scr-css')) return;
  const style = document.createElement('style');
  style.id = 'scr-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
