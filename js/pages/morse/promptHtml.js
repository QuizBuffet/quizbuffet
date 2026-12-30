// The question itself: a code to name (Read it, with Play again), a character to send (Tap it,
// with what has been sent so far), or a cipher with its rule and helper. Shared with the static
// samples (live false: no buttons).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { codeHtml } from './codeHtml.js';
import { charName } from './charName.js';
import { helpHtml } from './helpHtml.js';

export function promptHtml(q, run, live = true) {
  if (q.kind === 'read') return `<p class="mc-ask">${esc(t('mc.askRead'))}</p>
        <div class="mc-show">${codeHtml(q.code, 'mc-big')}</div>
        ${live ? `<div class="mm-row"><button type="button" class="mm-btn" data-act="play">${esc(t('mc.playAgain'))}</button></div>` : ''}`;
  if (q.kind === 'tap') return `<p class="mc-ask">${esc(t('mc.askTap'))}</p>
        <p class="mc-char">${charName(q.ch)}</p>
        ${live ? `<div class="mc-sent" id="mc-sent" aria-live="polite"><span class="mm-lab">${esc(t('mc.sent'))}</span> ${codeHtml(run.sent)}</div>` : ''}`;
  const rule = q.type === 'caesar' ? t('mc.rule.caesar', { n: q.key }) : q.type === 'rail' ? t('mc.rule.rail', { n: q.key }) : q.type === 'vigenere' ? t('mc.rule.vigenere', { key: q.key }) : t('mc.rule.atbash');
  return `<p class="mc-ask">${esc(t('mc.askCipher', { name: t(`mc.c.${q.type}`) }))}</p>
        <p class="mc-rule">${esc(rule)}</p>
        <p class="mc-text" lang="en">${esc(q.text)}</p>
        ${live ? helpHtml(q) : ''}`;
}
