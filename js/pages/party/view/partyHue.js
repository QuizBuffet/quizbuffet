// The colour hue (0 to 359) of a player, from the nickname, so the same name keeps its colour on
// every phone: the avatar disc and the leaderboard bar.
export function partyHue(name) {
  let h = 0;
  for (const c of String(name || '?').trim()) h = (h * 31 + c.codePointAt(0)) % 360;
  return h;
}
