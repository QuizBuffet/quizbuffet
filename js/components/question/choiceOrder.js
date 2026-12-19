// A fresh display order for a practice question's choices (answer ids, owner plan #10): shuffled,
// or the written order when pinReason() says the choices or letters depend on it.
import { pinReason } from './pinReason.js';

export function choiceOrder(question) {
  const ids = question.answers.map(a => a.id);
  if (pinReason(question)) return ids;
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
