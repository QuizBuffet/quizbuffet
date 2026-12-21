// Writes the Make it social top bar into the game frame around el (a party root or <main>), only
// when it changed, so the pills do not flicker on every redraw.
import { partyBarHtml } from './partyBarHtml.js';

export function setPartyBar(el, name, view = null) {
  const info = el?.closest('.game-screen')?.querySelector('.gs-info');
  if (!info) return;
  const html = partyBarHtml(name, view);
  if (info._qbBar === html) return;
  info._qbBar = html;
  info.innerHTML = html;
}
