// Online: every connected player still in the question (finale: still standing) has answered.
export function partyAllIn(state) {
  const { cur } = state;
  return state.players.every(p => !p.on || (cur.stand && p.out) || cur.answers[p.id] !== undefined);
}
