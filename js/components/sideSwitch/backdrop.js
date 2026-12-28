import { behindOf } from './behindOf.js';

// What shows where a swallowed section was. The wrappers the sections sit in turn see-through
// at once (body's own background moves to <html>, so the page looks the same), and a near-black
// layer under all the content (z-index -1) fades in or out. Only that layer's opacity changes,
// so the browser never repaints the page per frame (fading the wrappers' own colours did, and a
// background pattern cannot fade, so it jumped halfway). restoreBackdrop() puts it all back.
export const BLACK = '#04050a';
const BG = ['background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'background-attachment'];
let saved = null;

export function backdrop(pieces, dark) {
  restoreBackdrop();
  const html = document.documentElement, body = document.body;
  saved = [];
  const set = (el, vals) => {
    saved.push([el, BG.map(p => [p, el.style.getPropertyValue(p), el.style.getPropertyPriority(p)])]);
    for (const p of BG) el.style.setProperty(p, vals[p], 'important');
  };
  const bs = getComputedStyle(body);
  if (bs.backgroundColor !== 'rgba(0, 0, 0, 0)' || bs.backgroundImage !== 'none') {
    set(html, Object.fromEntries(BG.map(p => [p, bs.getPropertyValue(p)])));
  }
  const clear = Object.fromEntries(BG.map(p => [p, p === 'background-color' ? 'transparent' : p === 'background-image' ? 'none' : 'initial']));
  for (const el of behindOf(pieces)) if (el !== html) set(el, clear);
  const layer = document.createElement('div');
  layer.className = 'bh-back';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = `position:fixed;inset:0;z-index:-1;background:${BLACK};pointer-events:none;opacity:${dark ? 0 : 1};`;
  html.appendChild(layer);
  return layer;
}

export function restoreBackdrop() {
  document.querySelectorAll('.bh-back').forEach(el => el.remove());
  if (!saved) return;
  for (const [el, props] of saved) for (const [p, v, pr] of props) v ? el.style.setProperty(p, v, pr) : el.style.removeProperty(p);
  saved = null;
}
