// The definition with the term itself blanked out, so the clue never gives the answer away
// ("Firewall: a device ..." -> "___: a device ..."). Each word of a multi-word term with 4 or
// more letters is blanked too.
export function maskClue(clue, term) {
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = [term, ...String(term).split(/\s+/).filter(w => w.length >= 4)];
  let out = String(clue);
  for (const p of parts) out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${esc(p)}(?![\\p{L}\\p{N}])`, 'giu'), '___');
  return out;
}
