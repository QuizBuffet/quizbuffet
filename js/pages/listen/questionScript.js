// What Listen reads for one question, in order: the question, a short silent beat, choices A to D
// (a shorter beat between them), the thinking pause ('gap'), the right answer, then its explanation. Each part's say text is cleaned for
// speech; the transcript (renderTranscript.js) shows the same parts as written.
import { cleanSpeech } from './cleanSpeech.js';
import { t } from '../../i18n/t.js';
import { LISTEN } from './listenOptions.js';

export function questionScript(q, n) {
  const code = q.code ? ` ${t('listen.codeShown')}` : '';
  // A question with a sign reads the sign's alt text (its look, never its meaning) after the stem.
  const sign = q.sign ? ` ${t('listen.signShown', { alt: cleanSpeech(q._sign?.[2] || t('sign.alt')) })}` : '';
  const segs = [{ kind: 'q', say: `${t('listen.sayQuestion', { n })} ${cleanSpeech(q.text)}${code}${sign}` }];
  segs.push({ kind: 'beat', ms: LISTEN.BEAT_Q_MS });
  q.answers.forEach((a, i) => {
    if (i) segs.push({ kind: 'beat', ms: LISTEN.BEAT_OPT_MS });
    segs.push({ kind: 'opt', id: a.id, say: t('listen.sayChoice', { letter: a.id.toUpperCase(), text: cleanSpeech(a.text) }) });
  });
  segs.push({ kind: 'gap' });
  const right = q.answers.find(a => a.id === q.correct);
  segs.push({ kind: 'ans', say: t('listen.sayAnswer', { letter: String(q.correct).toUpperCase(), text: cleanSpeech(right?.text) }) });
  const why = cleanSpeech(q.explanations?.[q.correct]);
  if (why) segs.push({ kind: 'why', say: why });
  return segs;
}
