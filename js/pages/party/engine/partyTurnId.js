// Pass the phone: whose turn it is. In the finale, the next player still to play this lap.
export function partyTurnId(state) {
  if (state.stand) return state.stand.lap[0] || null;
  return state.players[state.turn % state.players.length]?.id || null;
}
