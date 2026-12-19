// Game settings in the lobby: rounds or board, how many questions (rounds), and the Last
// player standing finale. The host edits them; players see a one-line summary. Both see the
// scoring rules under them (partyScoringHtml).
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyScoringHtml } from './partyScoringHtml.js';

export function partySettingsHtml(view, editable) {
  const fmt = view.format === 'board' ? t('party.formatBoard') : t('party.formatRounds');
  if (!editable) {
    const n = view.format === 'rounds' ? ` · ${t('party.questionsN', { count: view.rounds, n: fmtNum(view.rounds) })}` : '';
    return `<p class="party-line">${t('party.format')}: ${fmt}${n}${view.finale ? ` · ${t('party.standTitle')}` : ''}</p>${partyScoringHtml()}`;
  }
  const radio = (v, label, note) => `<label class="party-opt"><input type="radio" name="party-format" value="${v}" data-set="format"${view.format === v ? ' checked' : ''}> <span>${label} <small>${note}</small></span></label>`;
  const rounds = view.format === 'rounds' ? `<label class="party-opt party-select">${t('party.roundsLabel')}
      <select data-set="rounds">${PARTY.ROUNDS.map(n => `<option value="${n}"${n === view.rounds ? ' selected' : ''}>${fmtNum(n)}</option>`).join('')}</select></label>` : '';
  return `<fieldset class="party-settings"><legend>${t('party.format')}</legend>
      ${radio('rounds', t('party.formatRounds'), t('party.roundsNote'))}
      ${radio('board', t('party.formatBoard'), t('party.boardNote'))}
      ${rounds}
      <label class="party-opt"><input type="checkbox" data-set="finale"${view.finale ? ' checked' : ''}> <span>${t('party.finale')}</span></label>
    </fieldset>${partyScoringHtml()}`;
}
