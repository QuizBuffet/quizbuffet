// The typing day streak from the day log (qb_typing.dl = { <local day>: pages typed }): `n` days
// in a row ending today, or yesterday when nothing is typed yet today (`today` says which);
// `best` is the longest streak this device has had.
export function typStreak(store, today) {
  const dl = store.dl || {};
  const typed = !!dl[today];
  let n = 0;
  for (let d = typed ? today : today - 1; dl[d]; d--) n += 1;
  return { n, today: typed, best: Math.max(store.sb || 0, n) };
}
