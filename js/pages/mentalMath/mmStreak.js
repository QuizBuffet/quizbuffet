// The mental math day streak from the day log (qb_mm.dl): `n` days in a row ending today, or
// yesterday when nothing is played yet today (`today` says which); `best` the longest so far.
export function mmStreak(store, today) {
  const dl = store.dl || {};
  const played = !!dl[today];
  let n = 0;
  for (let d = played ? today : today - 1; dl[d]; d--) n += 1;
  return { n, today: played, best: Math.max(store.sb || 0, n) };
}
