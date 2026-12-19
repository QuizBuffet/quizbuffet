// The one player alone at the top with points, or null (nobody scored yet, or a tie). Used to
// spot a lead change when a question closes.
export function partyLeader(players) {
  const top = Math.max(0, ...players.map(p => p.score));
  const lead = players.filter(p => p.score === top);
  return top > 0 && lead.length === 1 ? lead[0].id : null;
}
