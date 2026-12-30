// Every character of the Learn groups 0 to g, the pool a round at group g draws from.
import { learnGroups } from './learnGroups.js';

export function poolUpTo(g) {
  return learnGroups().slice(0, g + 1).flatMap(x => x.chars);
}
