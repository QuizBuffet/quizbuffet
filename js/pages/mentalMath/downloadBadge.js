// Saves an earned badge's card as a PNG (badgeCard): waits for the card's fonts, draws it, and
// hands the file to the browser as "quizbuffet-mental-math-<badge>.png". Nothing is uploaded.
import { badgeCard } from './badgeCard.js';

export async function downloadBadge(id, day) {
  try { await Promise.all([document.fonts.load("700 76px 'Libre Baskerville'"), document.fonts.load('700 30px Inter'), document.fonts.load('800 124px Inter')]); } catch (_) { /* draw with the fallback fonts */ }
  const cv = badgeCard(id, day);
  const blob = await new Promise(done => cv.toBlob(done, 'image/png'));
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `quizbuffet-mental-math-${id}.png`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}
