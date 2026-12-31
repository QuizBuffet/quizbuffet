// The lap this browser is on (owner 2026-12-30: no round of ten, and never a situation twice before
// all of them were seen): { ids: every situation in this browser's order, got: the answers so far }.
// A lap goes on where it stopped, takes in situations added to the site since and drops removed
// ones. A finished lap (or none) starts a new one, the situations missed last time first.
import { shuffle } from './shuffle.js';

export function lapFor(lap, list) {
  const byId = new Map(list.map(s => [s.id, s]));
  const old = (lap?.ids || []).map((id, k) => [id, lap.got[k]]).filter(([id]) => byId.has(id));
  const known = new Set(old.map(([id]) => id));
  const done = old.filter(([, g]) => g != null);
  const ahead = [...old.filter(([, g]) => g == null).map(([id]) => id), ...shuffle(list.map(s => s.id).filter(id => !known.has(id)))];
  if (ahead.length) return { ids: [...done.map(([id]) => id), ...ahead], got: done.map(([, g]) => g) };
  const missed = done.filter(([id, g]) => byId.get(id).a !== g).map(([id]) => id);
  const rest = done.map(([id]) => id).filter(id => !missed.includes(id));
  return { ids: [...shuffle(missed), ...shuffle(rest)], got: [] };
}
