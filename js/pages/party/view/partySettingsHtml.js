// The GAME panel in the lobby: Rounds or Board (a segmented pair of radios), the board or rounds
// description, how many questions (rounds only, PARTY.ROUNDS), and the Last player standing
// switch. The host edits them (data-set, read by renderParty's change handler); a player sees
// the same panel as plain text.
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partySettingsHtml(view, editable) {
  const board = view.format === 'board';
  const desc = `<p class="pt-desc">${t(board ? 'party.boardDesc' : 'party.roundsDesc')}</p>`;
  const head = `<h2 class="pt-kick">${t('party.format')}</h2>`;
  if (!editable) {
    const bits = [t(board ? 'party.formatBoard' : 'party.formatRounds')];
    if (!board) bits.push(t('party.questionsN', { count: view.rounds, n: fmtNum(view.rounds) }));
    if (view.finale) bits.push(t('party.standTitle'));
    return `<section class="pt-panel pt-game">${head}<p class="pt-summary">${bits.join(' · ')}</p>${desc}</section>`;
  }
  const opt = (set, v, label, on) => `<input type="radio" class="pt-seg-in" id="pt-${set}-${v}" name="pt-${set}" value="${v}" data-set="${set}"${on ? ' checked' : ''}><label for="pt-${set}-${v}">${label}</label>`;
  const rounds = board ? '' : `<fieldset class="pt-row"><legend class="party-sr">${t('party.roundsLabel')}</legend><span class="pt-row-l" aria-hidden="true">${t('party.roundsLabel')}</span>
      <span class="pt-seg pt-seg-n">${PARTY.ROUNDS.map(n => opt('rounds', n, fmtNum(n), n === view.rounds)).join('')}</span></fieldset>`;
  return `<section class="pt-panel pt-game">${head}
    <fieldset class="pt-seg pt-seg-f"><legend class="party-sr">${t('party.format')}</legend>${opt('format', 'rounds', t('party.formatRounds'), !board)}${opt('format', 'board', t('party.formatBoard'), board)}</fieldset>
    ${desc}${rounds}
    <label class="pt-switch" for="pt-finale"><span class="pt-switch-t">${t('party.finaleLabel')}<small>${t('party.finaleNote')}</small></span>
      <input type="checkbox" id="pt-finale" role="switch" data-set="finale"${view.finale ? ' checked' : ''}><span class="pt-knob" aria-hidden="true"></span></label>
  </section>`;
}
