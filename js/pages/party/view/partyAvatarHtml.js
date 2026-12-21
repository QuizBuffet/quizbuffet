// A player's round avatar: up to two initials on a colour picked from the nickname (partyHue), so
// the same name keeps its colour on every phone. On the Make it social table the disc is a fixed
// pastel, oklch(0.84 0.1 hue), with dark navy initials and a cream ring (partyTableCss.js; the
// colour pairing is a documented fixed exception in CLAUDE.md, measured at every hue).
import { partyEsc } from './partyEsc.js';
import { partyHue } from './partyHue.js';

export function partyAvatarHtml(name) {
  const clean = String(name || '?').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2)).toUpperCase();
  return `<span class="party-av" style="--h:${partyHue(clean)}" aria-hidden="true">${partyEsc(initials)}</span>`;
}
