// The three "what next" rows in the hero's progress card: the mixed quiz (its real session size
// from qb_session_size, minutes from the cert's pace when it has one, per 20 questions when the
// session is the whole bank), the heaviest domain first,
// and Flashcards as a warm up. counts: questions per domain, in cert.domains order ([] and totalQ
// null before they load: numbers drawn as '…').
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const row = (href, name, sub, go, attrs = '') =>
  `<li><a class="cp-next" href="${href}"${attrs}><span class="cp-next-name">${name}</span><span class="cp-next-sub">${sub}</span><span class="cp-next-go">${go} <span aria-hidden="true">→</span></span></a></li>`;

export function nextStepsHtml(cert, counts, totalQ) {
  const size = parseInt(localStorage.getItem('qb_session_size'), 10) || 0;
  const n = size && size < totalQ ? size : totalQ;
  const sized = size && size < totalQ;
  // With no session size stored the mix runs the whole bank, so the time is given per 20 questions
  // (a whole-bank total such as "about 1,520 min" helps nobody); no pace, no minutes.
  const per = sized ? n : 20;
  const mins = cert.pace ? Math.max(1, Math.round((per * cert.pace) / 60)) : 0;
  const sub = !mins ? t('cert.nextAllDomains')
    : t(sized ? 'cert.nextMinutes' : 'cert.nextPer20', { count: mins, n: fmtNum(mins) });
  const mix = row(`/${cert.slug}/mix/`, sized ? t('cert.nextMix', { count: n, n: fmtNum(n) }) : t('cert.nextMixAll'),
    sub, t('cert.nextGo'), ' data-next="mix"');
  let top = 0;
  cert.domains.forEach((d, i) => { if ((d.weight || 0) > (cert.domains[top].weight || 0)) top = i; });
  const d = cert.domains[top];
  const c = counts[top];
  const heavy = cert.bankWeights ? '' : row(`/${cert.slug}/${d.slug}/`, d.name, t('cert.nextHeavy'),
    c === undefined ? t('cert.nextQ', { count: 2, n: '…' }) : t('cert.nextQ', { count: c || 0, n: fmtNum(c || 0) }));
  const flash = row(modeLaunchUrl('flashcards', cert.slug), t('mode.flashcards'), t('cert.nextWarmUp'), totalQ ? fmtNum(totalQ) : '…', ' data-mode="flashcards"');
  return `<ul class="cp-next-list">${mix}${heavy}${flash}</ul>`;
}
