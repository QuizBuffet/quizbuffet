// True when a Build a Sentence answer (chunk indexes in placed order) reads as the correct order.
export function sentenceRight(task, placed) {
  const p = placed || [];
  return p.length === task.chunks.length && p.map(i => task.chunks[i]).join(' ') === task.chunks.join(' ');
}
