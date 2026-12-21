// The four answers as big colour tiles (periwinkle, mint, butter, tangerine, in that order, dark
// navy text), letter badge first. Buttons on a question; on a reveal (reveal = the view's reveal)
// list items: the right one keeps its colour with a check and "Right answer", the others turn
// dark with a dashed edge, a wrong pick of mine gets a cross and "Your pick", and each picker's
// avatar sits on their choice. State is always said in words or icons, never colour alone.
import { partyEsc } from './partyEsc.js';
import { partyNames } from './partyNames.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { PT_CHECK, PT_CROSS } from './partyIcons.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { t } from '../../../i18n/t.js';

export function partyTilesHtml(view, off, reveal = null) {
  const q = view.q;
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
  const code = c => (c ? `<pre class="q-code">${partyEsc(c)}</pre>` : '');
  const tiles = q.answers.map((a, i) => {
    const L = a.id.toUpperCase();
    const body = `<span class="pt-tl" aria-hidden="true">${L}</span><span class="pt-tt">${formatQuizText(a.text)}${code(a.code)}</span>`;
    if (!reveal) {
      const mine = view.mine === a.id;
      const tag = mine ? `<span class="pt-ttag">${view.mineWrong ? PT_CROSS + t('party.notItShort') : PT_CHECK + t('party.yourPick')}</span>` : '';
      return `<button type="button" class="pt-tile pt-t${i}${mine ? ` is-mine${view.mineWrong ? ' is-wrong party-shake' : ''}` : ''}" data-act="answer" data-c="${a.id}"${ref}${off ? ' disabled' : ''}${mine ? ' aria-pressed="true"' : ''} aria-label="${t('quiz.answerAria', { letter: L, text: partyEsc(a.text) })}">${body}${tag}</button>`;
    }
    const ok = a.id === reveal.correct;
    const who = Object.keys(reveal.chosen).filter(p => reveal.chosen[p] === a.id);
    const mineWrong = !ok && reveal.chosen[view.me] === a.id && view.conn === 'online';
    const tag = ok ? `<span class="pt-ttag">${PT_CHECK}${t('party.rightAnswer')}</span>` : mineWrong ? `<span class="pt-ttag">${PT_CROSS}${t('party.yourPick')}</span>` : '';
    const dots = who.length ? `<span class="party-dots" aria-label="${t('party.pickedBy', { names: partyNames(view, who) })}" role="img">${who.map(id => partyAvatarHtml(view.players.find(p => p.id === id)?.name || '?')).join('')}</span>` : '';
    return `<li class="pt-tile pt-t${i} ${ok ? 'is-right' : 'is-dim'}"${ref}>${body}${tag}${dots}</li>`;
  }).join('');
  return reveal
    ? `<ol class="pt-tiles pt-tiles-rev">${tiles}</ol>`
    : `<div class="pt-tiles" role="group" aria-label="${t('shell.answerChoices')}">${tiles}</div>`;
}
