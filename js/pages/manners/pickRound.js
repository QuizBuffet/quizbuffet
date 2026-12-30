// A round: n situations in random order, never the same one twice.
export function pickRound(list, n, rand = Math.random) {
  const ids = list.map(s => s.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, n);
}
