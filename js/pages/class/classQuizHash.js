// A class quiz's identity: the same tests, questions, order, time limit, answer mode and title
// always give the same number, on the teacher's phone and every student's.
import { fnv32 } from './fnv32.js';
import { classItemsParam } from './classItemsParam.js';

export function classQuizHash(spec) {
  return fnv32(`${spec.tests.join(',')}|${classItemsParam(spec)}|${spec.minutes || 0}|${spec.endOnly ? 1 : 0}|${spec.title || ''}`);
}
