// Grades an answer (a typed text or a picked choice index), updates the drill's session score,
// streak and best streak, and redraws with the result. A typed answer in the wrong format is not
// graded: the format message shows and the question stays open.
import { parseAnswer } from './parseAnswer.js';
import { saveSubnetBest } from './saveSubnetBest.js';
import { getSubnetBest } from './getSubnetBest.js';
import { renderSnt } from './renderSnt.js';

export function gradeSnt(ctx, root, answer) {
  if (ctx.done) return;
  const q = ctx.q;
  let right;
  if (typeof answer === 'number') {
    ctx.picked = q.choices[answer];
    right = ctx.picked === q.answer;
  } else {
    ctx.typed = answer;
    const key = parseAnswer(q.input, answer);
    if (key == null) {
      ctx.err = true;
      renderSnt(ctx, root, 'input');
      return;
    }
    right = key === q.key;
  }
  const s = ctx.score[ctx.drill];
  s.answered++;
  if (right) { s.correct++; s.streak++; } else s.streak = 0;
  saveSubnetBest(ctx.drill, s.streak);
  ctx.best = getSubnetBest();
  ctx.done = true;
  ctx.right = right;
  ctx.err = false;
  renderSnt(ctx, root, 'verdict');
}
