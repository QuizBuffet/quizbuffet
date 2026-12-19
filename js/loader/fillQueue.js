import { resolveStub } from './resolveStub.js';

// Replaces every stub in a session queue with its full question, in place (results screens list
// every question's text). A question that no longer exists is dropped.
export async function fillQueue(queue) {
  const full = await Promise.all(queue.map(q => resolveStub(q).catch(() => null)));
  queue.splice(0, queue.length, ...full.filter(Boolean));
  return queue;
}
