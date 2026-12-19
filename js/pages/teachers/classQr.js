// Draws a class link as a QR code for the board or a projector (Make it social's encoder, a
// bigger size here so a classroom can scan it from a distance).
import { partyQr } from '../party/view/partyQr.js';

export async function classQr(el, url) {
  await partyQr(el, url);
  const svg = el.querySelector('svg');
  if (svg) { svg.setAttribute('width', '240'); svg.setAttribute('height', '240'); }
}
