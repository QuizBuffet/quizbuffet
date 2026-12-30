// A quiz: KN.QUIZ_NAME "which knot is this" and KN.QUIZ_JOB "which knot for this job" questions,
// each knot or job at most once, mixed.
import { KN } from '../../data/knots.js';
import { shuffle } from './shuffle.js';
import { makeQuestion } from './makeQuestion.js';

export function makeQuiz() {
  const names = shuffle(KN.KNOTS).slice(0, KN.QUIZ_NAME).map(k => makeQuestion('name', k.id));
  const jobs = shuffle(KN.JOBS).slice(0, KN.QUIZ_JOB).map(j => makeQuestion('job', j.id));
  return { qs: shuffle([...names, ...jobs]), i: 0 };
}
