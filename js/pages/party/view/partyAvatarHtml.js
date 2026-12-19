// A player's round avatar: up to two initials on a colour picked from the nickname, so the same
// name keeps its colour on every phone. Fixed-colour exception (documented in CLAUDE.md): the
// disc is oklch(0.46 0.14 hue) with white initials, 6:1 or better at every hue, in every theme.
import { partyEsc } from './partyEsc.js';

export function partyAvatarHtml(name) {
  const clean = String(name || '?').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2)).toUpperCase();
  let h = 0;
  for (const c of clean) h = (h * 31 + c.codePointAt(0)) % 360;
  return `<span class="party-av" style="--h:${h}" aria-hidden="true">${partyEsc(initials)}</span>`;
}
