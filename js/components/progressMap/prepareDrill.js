// "Fix my weakest topic" / "Start this topic": one tap starts a drill on that topic. The button
// is a plain link to the topic's quiz (app.js routes it); just before it is followed this sets
// the session. With missed questions it is the domain page's Retake Failed (same session keys
// as renderDomainActions); otherwise the topic's quiz continues where it left off.
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { domainScore } from './domainScore.js';

export function prepareDrill(certSlug, domainSlug) {
  const key = `${certSlug}--${domainSlug}`;
  try {
    for (const k of ['_idx', '_failed', '_screen', '_session_ids', '_wrong', '_retake', '_sq']) sessionStorage.removeItem(`qbs_${key}${k}`);
    const { failed } = domainScore(key);
    if (!failed.length) return;
    const prog = getDomainProgress(key);
    if (prog.completed) localStorage.setItem(`qb_${key}`, JSON.stringify({ answers: prog.answers, completed: false }));
    sessionStorage.setItem(`qbs_${key}`, JSON.stringify(failed.map(String)));
    sessionStorage.setItem(`qbs_${key}_retake`, '1');
  } catch (_) {}
}
