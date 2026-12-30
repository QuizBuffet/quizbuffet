// One question with four choices (knot ids, shuffled): `name` shows a finished knot and asks its
// name, `job` names a job and asks which knot fits. Knots that would also do the job are never
// wrong choices.
import { KN } from '../../data/knots.js';
import { shuffle } from './shuffle.js';

export function makeQuestion(kind, ref) {
  const job = kind === 'job' ? KN.JOBS.find(j => j.id === ref) : null;
  const right = job ? job.knot : ref;
  const skip = new Set([right, ...(job ? job.ok : [])]);
  const wrong = shuffle(KN.KNOTS.map(k => k.id).filter(id => !skip.has(id))).slice(0, KN.CHOICES - 1);
  return { kind, ref, right, choices: shuffle([right, ...wrong]), got: null };
}
