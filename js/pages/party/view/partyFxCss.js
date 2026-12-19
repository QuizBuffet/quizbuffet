// Game-show styles for Make it social (avatars, scoreboard, points, reveal, board flip, podium,
// awards, confetti), injected once by renderParty. Theme tokens for every colour except two
// documented fixed exceptions: avatar discs (oklch 0.46 lightness, white initials, 6:1 or better
// at every hue) and confetti pieces (no text). All motion sits inside
// prefers-reduced-motion: no-preference; without it every screen is drawn in its end state.
const CSS = `
.party-av { display: inline-grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 50%; background: oklch(0.46 0.14 calc(var(--h) * 1deg)); color: #fff; font-size: 12px; font-weight: 700; letter-spacing: 0.3px; line-height: 1; font-family: system-ui, sans-serif; }
.party-player { align-items: center; }
.party-player .party-av { margin-right: 10px; }
.party-pname { flex: 1; min-width: 0; }
.party-pscore { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: clamp(16px, 4.2vw, 19px); }
.party-gain { color: var(--text); font-weight: 800; font-size: 0.85em; }
.party-flame { display: inline-block; vertical-align: -2px; margin-right: 2px; }
.party-spicy { display: inline-flex; align-items: center; gap: 2px; }
.party-combo { display: inline-flex; align-items: center; gap: 1px; margin-left: 6px; padding: 1px 7px 1px 5px; border: 1px solid var(--party-link); border-radius: 999px; color: var(--party-link); font-size: 13px; font-weight: 800; vertical-align: 1px; }
.party-double { margin: 0 0 8px; padding: 8px 12px; border: 2px solid var(--text); border-radius: 10px; color: var(--text); text-align: center; font-size: clamp(16px, 4.4vw, 19px); font-weight: 800; letter-spacing: 0.3px; }
.party-pts { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 0 10px; color: var(--text); font-size: clamp(15px, 4vw, 18px); }
.party-pts > span { padding: 2px 9px; border: 1px solid var(--border-mid); border-radius: 999px; font-weight: 700; }
.party-pts .party-pts-base { border-color: var(--text); }
.party-pts-total { font-size: 1.15em; }
.party-lead { margin: 6px 0 10px; padding: 8px 12px; border-left: 4px solid var(--party-link); background: var(--surface); color: var(--text); font-weight: 800; font-size: clamp(16px, 4.4vw, 19px); }
.party-choices { list-style: none; margin: 8px 0; padding: 0; }
.party-choice-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; padding: 9px 10px; border: 1px solid var(--border-mid); color: var(--text); font-size: clamp(15px, 4vw, 17px); line-height: 1.4; }
.party-choice-row.is-right { border: 2px solid var(--text); background: var(--subtle); font-weight: 700; }
.party-choice-row.is-dim { border-style: dashed; color: var(--text-mid); }
.party-choice-mark { flex: none; width: 1.1em; font-weight: 800; }
.party-choice-text { flex: 1; min-width: 0; }
.party-dots { display: inline-flex; flex: none; }
.party-dots .party-av { width: 24px; height: 24px; font-size: 10px; border: 2px solid var(--bg); margin-left: -6px; }
.party-wait, .party-host-hint { text-wrap: balance; }
.party-qclock.party-hurry { color: var(--text); font-weight: 800; }
.party-cell.is-used[data-v] { position: relative; }
.party-scoring { margin: 12px 0; padding: 4px 12px 2px; border: 1px solid var(--border-mid); }
.party-scoring summary { min-height: 44px; display: flex; align-items: center; color: var(--text); font-weight: 700; font-size: clamp(15px, 3.8vw, 17px); cursor: pointer; }
.party-podium { display: flex; justify-content: center; align-items: flex-end; gap: 10px; list-style: none; margin: 16px 0 10px; padding: 0; }
.party-step { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 30%; max-width: 140px; color: var(--text); text-align: center; }
.party-step .party-av { width: 40px; height: 40px; font-size: 15px; }
.party-step-1 .party-av { width: 52px; height: 52px; font-size: 18px; }
.party-step-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; font-size: 15px; }
.party-step-score { color: var(--text-mid); font-size: 14px; font-variant-numeric: tabular-nums; }
.party-step-block { display: grid; place-items: center; width: 100%; border: 1px solid var(--border-mid); border-bottom: none; border-radius: 8px 8px 0 0; background: var(--surface); color: var(--text); font-size: 26px; font-weight: 800; transform-origin: bottom; }
.party-step-1 .party-step-block { height: 96px; border: 2px solid var(--text); border-bottom: none; }
.party-step-2 .party-step-block { height: 70px; }
.party-step-3 .party-step-block { height: 52px; }
.party-awards { list-style: none; margin: 6px 0; padding: 0; }
.party-award { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid var(--border); color: var(--text); font-size: clamp(15px, 3.8vw, 17px); line-height: 1.4; }
.party-award-ico { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--party-link); color: var(--party-link); }
.party-confetti { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 3; }
.party-confetti i { position: absolute; top: -16px; left: var(--x); width: 8px; height: 13px; border-radius: 2px; background: oklch(0.7 0.17 calc(var(--h) * 1deg)); opacity: 0; }
.gs-tool { flex: none; display: inline-grid; place-items: center; min-width: 44px; min-height: 44px; padding: 0; border: 1px solid var(--border-mid); border-radius: 999px; background: var(--bg); color: var(--text); cursor: pointer; }
.gs-tool:is(:hover, :focus-visible) { background: var(--subtle); }
.gs-tool:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .party-gain { margin-right: 2px; } }
@media (prefers-reduced-motion: no-preference) {
  .party-player.is-scorer .party-av { animation: pf-pulse 0.9s ease-out 2; }
  .party-gain { position: absolute; right: 100%; margin-right: 6px; white-space: nowrap; animation: pf-fly 1.4s cubic-bezier(.2,.8,.2,1) both; }
  .party-combo { animation: pf-pop 0.5s cubic-bezier(.2,.9,.3,1.4) both; }
  .party-double { animation: pf-throb 1.2s ease-in-out 2; }
  .party-pts > * { animation: pf-pop 0.45s cubic-bezier(.2,.9,.3,1.4) both; }
  .party-pts > :nth-child(2) { animation-delay: 0.15s; }
  .party-pts > :nth-child(3) { animation-delay: 0.3s; }
  .party-pts > :nth-child(4) { animation-delay: 0.45s; }
  .party-pts > :nth-child(5) { animation-delay: 0.6s; }
  .party-lead { animation: pf-slide 0.5s ease-out 0.5s both; }
  .party-choice-row.is-dim { animation: pf-dim 0.6s ease-out both; }
  .party-choice-row.is-right { animation: pf-right 0.6s ease-out 0.2s both; }
  .party-dots .party-av { animation: pf-pop 0.4s cubic-bezier(.2,.9,.3,1.4) 0.5s both; }
  .answer-btn.party-shake { animation: pf-shake 0.42s ease-in-out; }
  .party-qclock.party-hurry { animation: pf-throb 1s ease-in-out infinite; }
  .party-cell.is-flipping { transition: transform 0.34s ease-in; transform: perspective(400px) rotateY(90deg); }
  .party-cell.just-used { animation: pf-flip 0.7s ease-out both; }
  .party-cell.just-used::before { content: attr(data-v); position: absolute; inset: 0; display: grid; place-items: center; color: var(--text); font-weight: 700; animation: pf-face 0.7s steps(1) both; }
  .party-step-block { animation: pf-rise 0.7s cubic-bezier(.2,.8,.2,1) both; }
  .party-step-3 .party-step-block { animation-delay: 0.2s; }
  .party-step-2 .party-step-block { animation-delay: 0.45s; }
  .party-step-1 .party-step-block { animation-delay: 0.7s; }
  .party-step .party-av, .party-step-name, .party-step-score { animation: pf-slide 0.4s ease-out 1.2s both; }
  .party-award { animation: pf-slide 0.45s ease-out both; animation-delay: calc(var(--i) * 0.25s); }
  .party-confetti i { animation: pf-fall 2.6s cubic-bezier(.3,.6,.5,1) var(--d) forwards; }
}
@keyframes pf-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--text) 45%, transparent); transform: scale(1); } 40% { transform: scale(1.18); } 100% { box-shadow: 0 0 0 12px transparent; transform: scale(1); } }
@keyframes pf-fly { 0% { opacity: 0; transform: translate(-70px, 40px) scale(1.6); } 25% { opacity: 1; } 80% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(0, -6px) scale(0.9); } }
@keyframes pf-pop { 0% { opacity: 0; transform: scale(0.4); } 100% { opacity: 1; transform: scale(1); } }
@keyframes pf-throb { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
@keyframes pf-slide { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: none; } }
@keyframes pf-dim { 0% { color: var(--text); border-style: solid; } 100% { color: var(--text-mid); } }
@keyframes pf-right { 0% { transform: scale(1); } 50% { transform: scale(1.03); } 100% { transform: scale(1); } }
@keyframes pf-shake { 0%, 100% { transform: none; } 20% { transform: translateX(-8px); } 40% { transform: translateX(7px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(3px); } }
@keyframes pf-flip { 0% { transform: perspective(400px) rotateY(0); background: var(--surface); border-style: solid; } 50% { transform: perspective(400px) rotateY(90deg); } 100% { transform: perspective(400px) rotateY(0); } }
@keyframes pf-face { 0% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes pf-rise { 0% { transform: scaleY(0); } 100% { transform: scaleY(1); } }
@keyframes pf-fall { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 85% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), 105vh) rotate(var(--rot)); } }
`;

export function partyFxCss() {
  if (document.getElementById('party-fx-css')) return;
  const style = document.createElement('style');
  style.id = 'party-fx-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
