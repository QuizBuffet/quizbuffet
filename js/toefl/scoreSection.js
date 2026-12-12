// Counts right answers in a section: every gap, multiple-choice question, and Build a Sentence
// item. Email, discussion, and speaking are self-checked, so they add nothing here.
import { parseGaps } from './parseGaps.js';
import { gapRight } from './gapRight.js';
import { sentenceRight } from './sentenceRight.js';

export function scoreSection(data, answers = {}) {
  let correct = 0, total = 0;
  for (const t of data.tasks) {
    if (t.type === 'complete-words') {
      parseGaps(t.text).forEach((g, i) => {
        if (i % 2) { total++; if (gapRight(answers[`${t.id}:${(i - 1) / 2}`], g)) correct++; }
      });
    } else if (t.type === 'choose-response') {
      total++; if (answers[t.id] === t.correct) correct++;
    } else if (t.type === 'build-sentence') {
      total++; if (sentenceRight(t, answers[t.id])) correct++;
    } else if (t.type !== 'interview' && Array.isArray(t.questions)) {
      t.questions.forEach(q => { total++; if (answers[q.id] === q.correct) correct++; });
    }
  }
  return { correct, total };
}
