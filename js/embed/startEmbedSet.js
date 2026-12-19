// Starts a set of state.n questions taken from the shuffled pool (wrapping around), easiest first.
import { renderEmbedQuestion } from './renderEmbedQuestion.js';

const ORDER = { easy: 0, medium: 1, 'medium-hard': 2, hard: 3 };

export function startEmbedSet(state) {
  const set = [];
  const size = Math.min(state.n, state.pool.length);
  for (let i = 0; i < size; i++) set.push(state.pool[(state.pos + i) % state.pool.length]);
  state.pos = (state.pos + size) % state.pool.length;
  set.sort((a, b) => (ORDER[a.f] ?? 1) - (ORDER[b.f] ?? 1));
  state.set = set;
  state.i = 0;
  state.right = 0;
  renderEmbedQuestion(state);
}
